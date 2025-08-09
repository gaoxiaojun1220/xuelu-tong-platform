
import type { RegistrationStep } from './types';

export const initialRegistrationSteps: RegistrationStep[] = [
  { id: 1, name: '资料审核', status: 'completed' },
  { id: 2, name: '人脸识别', status: 'pending' },
  { id: 3, name: '报到完成', status: 'pending' },
];
