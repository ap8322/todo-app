// AngularJS uses jQuery for angular.element only if window.jQuery exists when angular loads,
// so this module must be imported before angular.
import jQuery from 'jquery';

declare global {
  interface Window {
    jQuery: typeof jQuery;
    $: typeof jQuery;
  }
}

window.jQuery = window.$ = jQuery;
