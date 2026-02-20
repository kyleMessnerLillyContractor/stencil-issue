import { Component, h } from '@stencil/core';

@Component({
  tag: 'component-a',
  shadow: true,
})
export class ComponentA {
  render() {
    return <div />;
  }
}
