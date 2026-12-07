import angular from 'angular';

class HelloWorldController {
  title = '';

  constructor() {
    this.hello();
  }

  private hello(): void {
    this.title = 'Hello, World!';
  }
}

class HelloWorldDirective implements angular.IDirective {
  scope = {};
  restrict = 'E';
  controller = HelloWorldController;
  template = '<h1>{{ctrl.title}}</h1>';
  controllerAs = 'ctrl';
}

export const appModule = angular
  .module('app', [])
  .directive('helloWorld', () => new HelloWorldDirective()).name;
