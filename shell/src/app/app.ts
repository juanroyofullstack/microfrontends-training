import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import {
  ValidationResultPayload,
  WorkflowEventName,
  XmlPayload,
} from 'workflow-contracts';

@Component({
  imports: [CommonModule, RouterModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  protected statusMessage = 'Listo para diseñar workflows BPMN.';
  protected validationMessage = 'Sin validaciones ejecutadas todavía.';

  private readonly onXmlExported = (event: Event) => {
    const detail = (event as CustomEvent<XmlPayload>).detail;
    localStorage.setItem('workflow:last-xml', detail.xml);
    this.downloadXml(detail.xml);
    this.statusMessage = 'Diagrama exportado y guardado localmente.';
  };

  private readonly onValidationResult = (event: Event) => {
    const detail = (event as CustomEvent<ValidationResultPayload>).detail;
    this.validationMessage = detail.valid
      ? 'Validacion correcta: no se encontraron errores.'
      : `Validacion con ${detail.errors.length} error(es): ${detail.errors
          .map((error) => error.message)
          .join(' | ')}`;
  };

  constructor(private readonly router: Router) {}

  ngOnInit(): void {
    this.ensureWorkspaceOutlets();
    window.addEventListener(WorkflowEventName.XmlExported, this.onXmlExported);
    window.addEventListener(
      WorkflowEventName.ValidationResult,
      this.onValidationResult,
    );
  }

  ngOnDestroy(): void {
    window.removeEventListener(
      WorkflowEventName.XmlExported,
      this.onXmlExported,
    );
    window.removeEventListener(
      WorkflowEventName.ValidationResult,
      this.onValidationResult,
    );
  }

  protected requestSaveXml(): void {
    window.dispatchEvent(new CustomEvent(WorkflowEventName.RequestXml));
    this.statusMessage = 'Solicitando XML al designer...';
  }

  protected loadLastDiagram(): void {
    const xml = localStorage.getItem('workflow:last-xml');
    if (!xml) {
      this.statusMessage = 'No existe un diagrama guardado previamente.';
      return;
    }

    window.dispatchEvent(
      new CustomEvent<XmlPayload>(WorkflowEventName.LoadXml, {
        detail: { xml },
      }),
    );
    this.statusMessage = 'Cargando el ultimo diagrama guardado.';
  }

  protected requestValidation(): void {
    window.dispatchEvent(new CustomEvent(WorkflowEventName.RequestValidation));
    this.validationMessage = 'Ejecutando validaciones BPMN...';
  }

  private ensureWorkspaceOutlets(): void {
    this.router.navigate([
      {
        outlets: {
          left: ['tasklist'],
          center: ['designer'],
          right: ['metadata'],
        },
      },
    ]);
  }

  private downloadXml(xml: string): void {
    const blob = new Blob([xml], { type: 'application/xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'workflow.bpmn';
    anchor.click();
    URL.revokeObjectURL(url);
  }
}
