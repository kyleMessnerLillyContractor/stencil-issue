import { Component, h, Mixin } from '@stencil/core';
import { MyMixin } from './my-mixin';

@Component({
  tag: 'my-component',
  shadow: true,
})
export class MyComponent extends Mixin(MyMixin) {
  componentWillLoad(): void {
    console.log('component componentWillLoad');
  }

  connectedCallback(): void {
    console.log('component connectedCallback');
  }

  disconnectedCallback(): void {
    console.log('component disconnectedCallback');
  }

  render() {
    return <div />
  }
}
