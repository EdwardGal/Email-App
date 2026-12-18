import { headerv2 } from '../blocks/headerv2';
import { footer } from '../blocks/footer';
import { spacer } from '../blocks/spacer';
import { text } from '../blocks/text';
import { imagelink } from '../blocks/imagelink';
import { image } from '../blocks/image';



export const templatev2 = {

  blocks: [
    { ...headerv2, type: 'headerv2' },
    { ...text, type: 'text' },
    { ...imagelink, type: 'imagelink' },
    { ...spacer, type: 'spacer' },
    { ...image, type: 'image' },
    { ...spacer, type: 'spacer' },
    { ...image, type: 'image' },
    { ...spacer, type: 'spacer' },
    { ...image, type: 'image' },
    { ...spacer, type: 'spacer' },
    { ...image, type: 'image' },
    { ...spacer, type: 'spacer' },
    { ...imagelink, type: 'imagelink' },
    { ...spacer, type: 'spacer' },
    { ...footer, type: 'footer' },
  ],

};
