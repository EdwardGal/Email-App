import { headerv1 } from '../blocks/headerv1';
import { cardv1 } from '../blocks/cardv1';
import { footer } from '../blocks/footer';
import { spacer } from '../blocks/spacer';
import { cardv2 } from '../blocks/cardv2';
import { text } from '../blocks/text';



export const templatev1 = {

  blocks: [
    { ...headerv1, type: 'headerv1' },
    { ...text, type: 'text' },
    { ...cardv2, type: 'cardv2' },
    { ...spacer, type: 'spacer' },
    { ...cardv2, type: 'cardv2' },
    { ...spacer, type: 'spacer' },
    { ...cardv2, type: 'cardv2' },
    { ...spacer, type: 'spacer' },
    { ...cardv2, type: 'cardv2' },
    { ...spacer, type: 'spacer' },
    { ...cardv1, type: 'cardv1' },
    { ...spacer, type: 'spacer' },
    { ...footer, type: 'footer' },
  ],

};
