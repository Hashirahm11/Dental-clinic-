import { Component, type ErrorInfo, type PropsWithChildren } from 'react';
import { Button } from './Button';

interface RouteErrorBoundaryState {
  hasError: boolean;
}

export class RouteErrorBoundary extends Component<PropsWithChildren, RouteErrorBoundaryState> {
  state: RouteErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): RouteErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {}

  render() {
    if (this.state.hasError) {
      return (
        <section className="container-narrow py-20 text-center space-y-4">
          <h1 className="font-display text-[28px] font-medium text-foreground">
            Unable to load this view
          </h1>
          <p className="text-[15.5px] text-muted">
            Please reload the page or return to the studio home page.
          </p>
          <div className="pt-2">
            <Button
              type="button"
              variant="primary"
              onClick={() => {
                this.setState({ hasError: false });
                window.location.assign('/');
              }}
            >
              Return Home
            </Button>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
