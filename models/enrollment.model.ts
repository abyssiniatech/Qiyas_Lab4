import { Temporal } from "@js-temporal/polyfill";

export {Temporal} from "@js-temporal/polyfill";
export interface EnrollmentRecod {
    readonly studentId:string;
    readonly courseCode:string;
    enrolledAt:Temporal.Instant;
}