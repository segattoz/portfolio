import { Component, type ReactNode } from 'react';
import { CoreFallback } from './CoreFallback';
export class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <CoreFallback /> : this.props.children;
  }
}
