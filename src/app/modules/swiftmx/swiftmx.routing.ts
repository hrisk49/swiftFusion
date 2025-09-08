import {Routes} from '@angular/router';

import {PrimeTable} from '../../shared/components/prime-table/prime-table';
import { PrimeTableOut } from '../../shared/components/prime-table-out/prime-table-out';
import { SwiftMessagingInterface } from '../../shared/components/swift-messaging-interface/swift-messaging-interface';
import { AllComponentsPage } from '../../shared/components/all-components-page/all-components-page';
import {Authorization} from '../../shared/components/authorization/authorization';

export const SwiftmxRouting: Routes = [
  {path: 'components', component: AllComponentsPage},
  
  {path: 'swift-messaging-interface', component: SwiftMessagingInterface},
  {path: 'authorization', component: Authorization},
  {path: 'optimus-prime', component: PrimeTable},
  {path: 'optimus-prime-out', component: PrimeTableOut},
  {path: 'components', component: AllComponentsPage},
];
