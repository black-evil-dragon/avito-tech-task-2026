import type { ReactNode } from "react";

interface PageResultProps {
    visual?: ReactNode
    title: string
    description?: ReactNode
    actions?: ReactNode
}

export const PageResult = ({ visual, title, description, actions }: PageResultProps) => {
    return (<>
        <div className="flex flex-col items-center justify-center text-center p-8 max-w-md mx-auto min-h-100">
            {visual && (
                <div className="mb-6 text-emerald-600 font-bold tracking-tight">
                    {visual}
                </div>
            )}

            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 mb-3">
                {title}
            </h1>

            {description && (
                <div className="text-sm text-slate-500 mb-8 max-w-sm space-y-1">
                    {description}
                </div>
            )}

            {actions && (
                <div className="flex flex-wrap gap-3 justify-center">
                    {actions}
                </div>
            )}
        </div>
    </>);
};