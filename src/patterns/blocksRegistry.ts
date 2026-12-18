import { text } from './blocks/text';
import { image } from './blocks/image';
import { button } from './blocks/buttons';
import { cardv1 } from './blocks/cardv1';
import { title } from './blocks/title';
import { cardTitle } from './blocks/cardTitle';
import { cardv2 } from './blocks/cardv2';
import { cardv3 } from './blocks/cardv3';
import { footer } from './blocks/footer';
import { footerv2 } from './blocks/footerv2';
import { headerv1 } from './blocks/headerv1';
import { headerv2 } from './blocks/headerv2';
import { headerv3 } from './blocks/headerv3';
import { imagebg } from './blocks/imagebg';
import { imagelink } from './blocks/imagelink';
import { spacer } from './blocks/spacer';
import type { BlockDefinition } from './types';

export const BLOCKS_REGISTRY: Record<string, BlockDefinition> = {
  text,
  title,
  cardTitle,
  image,
  button,
  cardv1,
  cardv2,
  cardv3,
  footer,
  footerv2,
  headerv1,
  headerv2,
  headerv3,
  imagebg,
  imagelink,
  spacer,
}
