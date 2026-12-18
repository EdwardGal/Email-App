import { headerv3 } from '../blocks/headerv3';
import { footerv2 } from '../blocks/footerv2';
import { spacer } from '../blocks/spacer';
import { text } from '../blocks/text';
import { imagelink } from '../blocks/imagelink';
import { title } from '../blocks/title';
import { cardTitle } from '../blocks/cardTitle';


export const kinov1 = {
  mode: 'dark',
  blocks: [
    { ...headerv3, type: 'headerv3' },
    { ...title, type: 'title' },
    { ...text, type: 'text' },
    { ...spacer, type: 'spacer' },
    { ...cardTitle, type: 'cardTitle' },
    { ...imagelink, type: 'imagelink' },
    { ...spacer, type: 'spacer' },
    { ...imagelink, type: 'imagelink' },
    { ...spacer, type: 'spacer' },
    { ...cardTitle, type: 'cardTitle' },
    { ...imagelink, type: 'imagelink' },
    { ...spacer, type: 'spacer' },
    { ...imagelink, type: 'imagelink' },
    { ...spacer, type: 'spacer' },
    { ...footerv2, type: 'footerv2' },
  ]
};
