// Generated from src/glaze: change that.

import { QuestionRoot as BaseQuestionRoot, QuestionChoice as BaseQuestionChoice, QuestionControl as BaseQuestionControl, QuestionLabel as BaseQuestionLabel, QuestionRuleOut as BaseQuestionRuleOut, QuestionVerdict as BaseQuestionVerdict } from "bisque-ui/solid/question/question";
import { type ButtonStyle } from "./button.tsx";
export type QuestionRootProps = {
    marks?: "controls" | "letters";
    orientation?: "vertical" | "horizontal";
} & Parameters<typeof BaseQuestionRoot>[0];
export declare function QuestionRoot(props: QuestionRootProps): import("@solidjs/web").JSX.Element;
export declare function QuestionChoice(props: Parameters<typeof BaseQuestionChoice>[0]): import("@solidjs/web").JSX.Element;
export declare function QuestionControl(props: Parameters<typeof BaseQuestionControl>[0]): import("@solidjs/web").JSX.Element;
export declare function QuestionLabel(props: Parameters<typeof BaseQuestionLabel>[0]): import("@solidjs/web").JSX.Element;
export declare function QuestionRuleOut(props: Parameters<typeof BaseQuestionRuleOut>[0] & ButtonStyle): import("@solidjs/web").JSX.Element;
export declare function QuestionVerdict(props: Parameters<typeof BaseQuestionVerdict>[0]): import("@solidjs/web").JSX.Element;
