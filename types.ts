
export type ViewState = 'form' | 'loading' | 'results';

export interface Student {
  name: string;
  id: string;
  university: string;
  major: string;
  admissionId: string;
  issueDate: string;
}

export type StepStatus = 'pending' | 'in_progress' | 'completed';

export interface RegistrationStep {
  id: number;
  name: string;
  status: StepStatus;
}

export interface Announcement {
  title: string;
  content: string;
}
