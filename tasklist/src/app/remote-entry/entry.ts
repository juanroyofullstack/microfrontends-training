import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  AddNodePayload,
  SupportedNodeType,
  WorkflowEventName,
} from 'workflow-contracts';

interface PaletteItem {
  label: string;
  type: SupportedNodeType;
  hint: string;
}

@Component({
  imports: [CommonModule],
  selector: 'app-tasklist-entry',
  template: `
    <section class="tasklist-panel">
      <header>
        <h2>Tasklist</h2>
        <p>Selecciona un bloque para insertarlo en el canvas BPMN.</p>
      </header>

      <ul>
        @for (item of paletteItems; track item.type) {
          <li>
            <button type="button" (click)="addToDesigner(item)">
              <span>{{ item.label }}</span>
              <small>{{ item.hint }}</small>
            </button>
          </li>
        }
      </ul>
    </section>
  `,
  styles: [
    `
    .tasklist-panel {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      height: 100%;
      padding: 0.9rem;
      font-family: 'Avenir Next', 'Segoe UI', sans-serif;
    }

    h2 {
      margin: 0;
      font-size: 1rem;
    }

    p {
      color: #475569;
      font-size: 0.8rem;
      margin: 0.35rem 0 0;
    }

    ul {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    button {
      align-items: flex-start;
      background: #f8fafc;
      border: 1px solid #dbe2ea;
      border-radius: 0.6rem;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
      padding: 0.6rem;
      text-align: left;
      width: 100%;
    }

    button:hover {
      background: #ecfeff;
      border-color: #14b8a6;
    }

    span {
      font-size: 0.85rem;
      font-weight: 700;
      color: #0f172a;
    }

    small {
      color: #475569;
      font-size: 0.74rem;
    }
    `,
  ],
})
export class RemoteEntry {
  protected readonly paletteItems: PaletteItem[] = [
    { label: 'Start Event', type: 'bpmn:StartEvent', hint: 'Inicio de flujo' },
    { label: 'User Task', type: 'bpmn:UserTask', hint: 'Actividad manual' },
    {
      label: 'Service Task',
      type: 'bpmn:ServiceTask',
      hint: 'Actividad automatizada',
    },
    {
      label: 'Script Task',
      type: 'bpmn:ScriptTask',
      hint: 'Logica embebida',
    },
    {
      label: 'Exclusive Gateway',
      type: 'bpmn:ExclusiveGateway',
      hint: 'Decision condicional',
    },
    { label: 'End Event', type: 'bpmn:EndEvent', hint: 'Fin de flujo' },
  ];

  protected addToDesigner(item: PaletteItem): void {
    const detail: AddNodePayload = {
      type: item.type,
      label: item.label,
    };

    window.dispatchEvent(
      new CustomEvent<AddNodePayload>(WorkflowEventName.AddNode, {
        detail,
      }),
    );
  }
}
