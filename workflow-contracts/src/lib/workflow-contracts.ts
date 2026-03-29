export const WorkflowEventName = {
  AddNode: 'workflow:add-node',
  SelectedElement: 'workflow:selected-element',
  UpdateMetadata: 'workflow:update-metadata',
  RequestXml: 'workflow:request-xml',
  XmlExported: 'workflow:xml-exported',
  LoadXml: 'workflow:load-xml',
  RequestValidation: 'workflow:request-validation',
  ValidationResult: 'workflow:validation-result',
} as const;

export type WorkflowEventName =
  (typeof WorkflowEventName)[keyof typeof WorkflowEventName];

export type SupportedNodeType =
  | 'bpmn:StartEvent'
  | 'bpmn:EndEvent'
  | 'bpmn:UserTask'
  | 'bpmn:ServiceTask'
  | 'bpmn:ScriptTask'
  | 'bpmn:ExclusiveGateway';

export interface AddNodePayload {
  type: SupportedNodeType;
  label: string;
}

export interface SelectedElementPayload {
  id: string;
  type: string;
  name?: string;
  documentation?: string;
}

export interface MetadataUpdatePayload {
  id: string;
  name?: string;
  documentation?: string;
}

export interface XmlPayload {
  xml: string;
}

export interface ValidationError {
  code: string;
  message: string;
}

export interface ValidationResultPayload {
  valid: boolean;
  errors: ValidationError[];
}
