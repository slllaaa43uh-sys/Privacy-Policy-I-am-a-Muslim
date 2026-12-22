import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Unhandled UI Error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-white px-6 py-16 text-center">
          <div className="max-w-md border border-[#D9E1DD] p-8 rounded-xl">
            <h1 className="text-xl font-semibold text-[#0B3D29] mb-3">
              حدث خطأ غير متوقع / Something went wrong
            </h1>
            <p className="text-sm text-[#55665E] mb-6 leading-relaxed">
              يرجى إعادة تحميل الصفحة أو التواصل عبر البريد الرسمي: salahmhdly2@gmail.com
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium bg-[#0B3D29] text-white rounded-lg hover:bg-[#07291C] transition-colors cursor-pointer"
            >
              إعادة تحميل الصفحة / Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
