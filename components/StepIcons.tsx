import { Power as P, RefreshCw, Unlock as U, Wrench } from "lucide-react";

const props = { size: 36, strokeWidth: 1.5, "aria-hidden": true } as const;
export const Power = () => <P {...props} />;
export const Unlock = () => <U {...props} />;
export const Repeat = () => <RefreshCw {...props} />;
export const ScrewdriverIcon = () => <Wrench {...props} />;
