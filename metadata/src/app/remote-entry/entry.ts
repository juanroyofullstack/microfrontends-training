import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  MetadataUpdatePayload,
  SelectedElementPayload,
  WorkflowEventName,
} from 'workflow-contracts';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-metadata-entry',
  template: `
    <section class="metadata-panel">
      <header>
        <h2>Metadata</h2>
        <p>Configura propiedades del elemento seleccionado en el canvas.</p>
      </header>

      @if (selectedElement) {
        <form class="metadata-form" (ngSubmit)="applyChanges()">
          <label>
            ID
            <input type="text" [value]="selectedElement.id" disabled />
          </label>

          <label>
            Nombre
            <input type="text" [(ngModel)]="name" name="name" />
          </label>

          <label>
            Documentacion
            <textarea rows="6" [(ngModel)]="documentation" name="documentation"></textarea>
          </label>

          <button type="submit">Aplicar</button>
        </form>
      } @else {
        <p class="empty-state">Selecciona un nodo en el designer para editar metadata.</p>
      }
    </section>
  `,
  styles: [
    `
      .metadata-panel {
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

      .metadata-form {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
      }

      label {
        display: flex;
        flex-direction: column;
        font-size: 0.78rem;
        font-weight: 600;
        gap: 0.28rem;
      }

      input,
      textarea {
        border: 1px solid #dbe2ea;
        border-radius: 0.5rem;
        font-size: 0.85rem;
        padding: 0.45rem;
      }

      textarea {
        resize: vertical;
      }

      button {
        align-self: flex-start;
        background: #0f766e;
        border: 0;
        border-radius: 0.5rem;
        color: #ffffff;
        cursor: pointer;
        font-weight: 700;
        padding: 0.5rem 0.85rem;
      }

      .empty-state {
        border: 1px dashed #cbd5e1;
        border-radius: 0.6rem;
        margin-top: 0.4rem;
        padding: 0.8rem;
      }
    `,
  ],
})
export class RemoteEntry implements OnInit, OnDestroy {
  protected selectedElement: SelectedElementPayload | null = null;
  protected name = '';
  protected documentation = '';

  private readonly onSelectionChange = (event: Event) => {
    const detail = (event as CustomEvent<SelectedElementPayload>).detail;
    this.selectedElement = detail;
    this.name = detail.name ?? '';
    this.documentation = detail.documentation ?? '';
  };

  ngOnInit(): void {
    window.addEventListener(
      WorkflowEventName.SelectedElement,
      this.onSelectionChange,
    );
  }

  ngOnDestroy(): void {
    window.removeEventListener(
      WorkflowEventName.SelectedElement,
      this.onSelectionChange,
    );
  }

  protected applyChanges(): void {
    if (!this.selectedElement) {
      return;
    }

    const payload: MetadataUpdatePayload = {
      id: this.selectedElement.id,
      name: this.name,
      documentation: this.documentation,
    };

    window.dispatchEvent(
      new CustomEvent<MetadataUpdatePayload>(WorkflowEventName.UpdateMetadata, {
        detail: payload,
      }),
    );
  }
}
