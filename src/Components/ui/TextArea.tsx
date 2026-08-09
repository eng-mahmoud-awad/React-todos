import { type TextareaHTMLAttributes, forwardRef } from "react";

interface IProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = forwardRef<HTMLTextAreaElement, IProps>(
  ({ className = "", ...rest }, ref) => {
    return (
      <textarea
        ref={ref}
        className={`w-full rounded-lg border border-gray-300 p-3 text-md text-black bg-transparent shadow-md focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600 ${className}`}
        rows={6}
        {...rest}
      />
    );
  }
);

export default Textarea;