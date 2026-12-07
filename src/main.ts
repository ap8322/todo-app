import './jquery-global';
import angular from 'angular';
import './style.scss';
import { appModule } from './app';

angular.bootstrap(document.body, [appModule]);
