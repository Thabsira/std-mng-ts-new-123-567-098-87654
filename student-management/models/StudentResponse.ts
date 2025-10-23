
import { Student } from "./Student";

export interface StudentResponse {
  success: boolean;
  message: string;
  data?: Student | Student[];
}
