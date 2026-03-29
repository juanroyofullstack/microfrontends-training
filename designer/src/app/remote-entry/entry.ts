import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import BpmnModeler from 'bpmn-js/lib/Modeler';
import {
  AddNodePayload,
  MetadataUpdatePayload,
  SelectedElementPayload,
  ValidationError,
  ValidationResultPayload,
  WorkflowEventName,
  XmlPayload,
} from 'workflow-contracts';

const STARTER_XML = `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"
  xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI"
  xmlns:dc="http://www.omg.org/spec/DD/20100524/DC"
  xmlns:di="http://www.omg.org/spec/DD/20100524/DI"
  targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="Process_1" isExecutable="false">
    <bpmn:startEvent id="StartEvent_1" name="Inicio" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="Process_1">
      <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="StartEvent_1">
        <dc:Bounds x="180" y="140" width="36" height="36" />
      </bpmndi:BPMNShape>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`;

@Component({
  imports: [CommonModule],
  selector: 'app-designer-entry',
  template: `
    <section class="designer-panel">
      <header>
        <h2>BPMN Designer</h2>
        <p>{{ designerStatus }}</p>
      </header>
      <div class="canvas-wrapper" #canvasHost></div>
    </section>
  `,
  styles: [
    `
      .designer-panel {
        display: grid;
        grid-template-rows: auto 1fr;
        height: 100%;
        min-height: 0;
        font-family: 'Avenir Next', 'Segoe UI', sans-serif;
      }

      header {
        border-bottom: 1px solid #e2e8f0;
        padding: 0.75rem;
      }

      h2 {
        margin: 0;
        font-size: 1rem;
      }

      p {
        color: #475569;
        font-size: 0.8rem;
        margin: 0.3rem 0 0;
      }

      .canvas-wrapper {
        min-height: 0;
      }
    `,
  ],
})
export class RemoteEntry implements AfterViewInit, OnDestroy {
  @ViewChild('canvasHost', { static: true })
  private canvasHost!: ElementRef<HTMLDivElement>;

  protected designerStatus = 'Inicializando modelador BPMN...';

  private modeler: BpmnModeler | null = null;

  private readonly onAddNode = (event: Event) => {
    const detail = (event as CustomEvent<AddNodePayload>).detail;
    this.addNode(detail);
  };

  private readonly onUpdateMetadata = (event: Event) => {
    const detail = (event as CustomEvent<MetadataUpdatePayload>).detail;
    this.applyMetadata(detail);
  };

  private readonly onRequestXml = () => {
    void this.exportXml();
  };

  private readonly onLoadXml = (event: Event) => {
    const detail = (event as CustomEvent<XmlPayload>).detail;
    void this.importXml(detail.xml);
  };

  private readonly onRequestValidation = () => {
    this.validateDiagram();
  };

  async ngAfterViewInit(): Promise<void> {
    this.modeler = new BpmnModeler({
      container: this.canvasHost.nativeElement,
      keyboard: {
        bindTo: window,
      },
    });

    this.registerDesignerEvents();
    this.registerWindowEvents();
    await this.importXml(STARTER_XML);
  }

  ngOnDestroy(): void {
    this.unregisterWindowEvents();
    this.modeler?.destroy();
    this.modeler = null;
  }

  private registerDesignerEvents(): void {
    const eventBus = this.modeler?.get<any>('eventBus');

    eventBus?.on('selection.changed', (event: { newSelection: any[] }) => {
      const element = event.newSelection?.[0];
      if (!element) {
        return;
      }

      const detail: SelectedElementPayload = {
        id: element.id,
        type: element.type,
        name: element.businessObject?.name,
        documentation:
          element.businessObject?.documentation?.[0]?.text ?? undefined,
      };

      window.dispatchEvent(
        new CustomEvent<SelectedElementPayload>(WorkflowEventName.SelectedElement, {
          detail,
        }),
      );
    });

    eventBus?.on('commandStack.changed', () => {
      this.designerStatus = 'Canvas actualizado.';
    });
  }

  private registerWindowEvents(): void {
    window.addEventListener(WorkflowEventName.AddNode, this.onAddNode);
    window.addEventListener(
      WorkflowEventName.UpdateMetadata,
      this.onUpdateMetadata,
    );
    window.addEventListener(WorkflowEventName.RequestXml, this.onRequestXml);
    window.addEventListener(WorkflowEventName.LoadXml, this.onLoadXml);
    window.addEventListener(
      WorkflowEventName.RequestValidation,
      this.onRequestValidation,
    );
  }

  private unregisterWindowEvents(): void {
    window.removeEventListener(WorkflowEventName.AddNode, this.onAddNode);
    window.removeEventListener(
      WorkflowEventName.UpdateMetadata,
      this.onUpdateMetadata,
    );
    window.removeEventListener(WorkflowEventName.RequestXml, this.onRequestXml);
    window.removeEventListener(WorkflowEventName.LoadXml, this.onLoadXml);
    window.removeEventListener(
      WorkflowEventName.RequestValidation,
      this.onRequestValidation,
    );
  }

  private addNode(payload: AddNodePayload): void {
    if (!this.modeler) {
      return;
    }

    const canvas = this.modeler.get<any>('canvas');
    const elementFactory = this.modeler.get<any>('elementFactory');
    const modeling = this.modeler.get<any>('modeling');
    const root = canvas.getRootElement();
    const { x, y, width, height } = canvas.viewbox();

    const shape = elementFactory.createShape({
      type: payload.type,
    });

    modeling.createShape(
      shape,
      {
        x: x + width / 2,
        y: y + height / 2,
      },
      root,
    );

    this.designerStatus = `${payload.label} agregado al canvas.`;
  }

  private applyMetadata(payload: MetadataUpdatePayload): void {
    if (!this.modeler) {
      return;
    }

    const elementRegistry = this.modeler.get<any>('elementRegistry');
    const modeling = this.modeler.get<any>('modeling');
    const bpmnFactory = this.modeler.get<any>('bpmnFactory');
    const eventBus = this.modeler.get<any>('eventBus');
    const element = elementRegistry.get(payload.id);

    if (!element) {
      return;
    }

    const update: Record<string, unknown> = {};
    if (payload.name !== undefined) {
      update['name'] = payload.name;
    }

    if (Object.keys(update).length > 0) {
      modeling.updateProperties(element, update);
    }

    if (payload.documentation !== undefined) {
      const documentation = payload.documentation.trim();
      element.businessObject.documentation = documentation
        ? [
            bpmnFactory.create('bpmn:Documentation', {
              text: documentation,
            }),
          ]
        : [];
      eventBus.fire('elements.changed', { elements: [element] });
    }

    this.designerStatus = `Metadata actualizada para ${payload.id}.`;
  }

  private async importXml(xml: string): Promise<void> {
    if (!this.modeler) {
      return;
    }

    try {
      await this.modeler.importXML(xml);
      const canvas = this.modeler.get<any>('canvas');
      canvas.zoom('fit-viewport');
      this.designerStatus = 'Diagrama cargado correctamente.';
    } catch {
      this.designerStatus = 'No se pudo cargar el XML BPMN.';
    }
  }

  private async exportXml(): Promise<void> {
    if (!this.modeler) {
      return;
    }

    try {
      const result = await this.modeler.saveXML({ format: true });
      const xml = result.xml ?? '';

      if (!xml) {
        this.designerStatus = 'No se pudo exportar el XML BPMN.';
        return;
      }

      window.dispatchEvent(
        new CustomEvent<XmlPayload>(WorkflowEventName.XmlExported, {
          detail: {
            xml,
          },
        }),
      );
      this.designerStatus = 'XML generado correctamente.';
    } catch {
      this.designerStatus = 'No se pudo exportar el XML BPMN.';
    }
  }

  private validateDiagram(): void {
    if (!this.modeler) {
      return;
    }

    const elementRegistry = this.modeler.get<any>('elementRegistry');
    const errors: ValidationError[] = [];
    const elements = elementRegistry.filter((element: any) => !!element.businessObject);

    const starts = elements.filter((element: any) => element.type === 'bpmn:StartEvent');
    const ends = elements.filter((element: any) => element.type === 'bpmn:EndEvent');

    if (starts.length === 0) {
      errors.push({
        code: 'START_REQUIRED',
        message: 'El diagrama necesita al menos un Start Event.',
      });
    }

    if (ends.length === 0) {
      errors.push({
        code: 'END_REQUIRED',
        message: 'El diagrama necesita al menos un End Event.',
      });
    }

    const unnamedTasks = elements.filter(
      (element: any) =>
        element.type?.includes('Task') && !element.businessObject?.name?.trim(),
    );

    if (unnamedTasks.length > 0) {
      errors.push({
        code: 'TASK_NAME_REQUIRED',
        message: 'Todas las tareas deben tener nombre.',
      });
    }

    const payload: ValidationResultPayload = {
      valid: errors.length === 0,
      errors,
    };

    window.dispatchEvent(
      new CustomEvent<ValidationResultPayload>(WorkflowEventName.ValidationResult, {
        detail: payload,
      }),
    );
  }
}
