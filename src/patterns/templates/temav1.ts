import { headerv1 } from '../blocks/headerv1';
import { footer } from '../blocks/footer';
import { spacer } from '../blocks/spacer';
import { text } from '../blocks/text';
import { imagelink } from '../blocks/imagelink';
import { title } from '../blocks/title';
import { cardv3 } from '../blocks/cardv3';

export const temav1 = {
  blocks: [
    { ...headerv1, type: 'headerv1' },
    { ...text, type: 'text' },
    { ...imagelink, type: 'imagelink' },
    { ...spacer, type: 'spacer' },
    { ...title, type: 'title' },
    { ...cardv3, type: 'cardv3' },
    { ...spacer, type: 'spacer' },
    { ...title, type: 'title' },
    { ...cardv3, type: 'cardv3' },
    { ...spacer, type: 'spacer' },
    { ...title, type: 'title' },
    { ...cardv3, type: 'cardv3' },
    { ...spacer, type: 'spacer' },
    { ...title, type: 'title' },
    { ...cardv3, type: 'cardv3' },
    { ...spacer, type: 'spacer' },
    { ...footer, type: 'footer' },
  ],

};
