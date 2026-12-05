import type { Recipe } from './recipes'
import PLOV_S_GRIBAMI from './lenten/plov-s-gribami.json'
import KAPUSTA_S_GRIBAMI_I_CHERNOSLIVOM from './lenten/kapusta-s-gribami-i-chernoslivom.json'
import CHANA_MASALA from './lenten/chana-masala.json'
import DAL_IZ_ZHELTOY_CHECHEVITSY from './lenten/dal-iz-zheltoy-chechevitsy.json'
import RADZHMA_KRASNAYA_FASOL_KARRI from './lenten/radzhma-krasnaya-fasol-karri.json'
import ALU_GOBI from './lenten/alu-gobi.json'
import BAYGAN_BHARTA from './lenten/baygan-bharta.json'
import OVOSCHNOE_BIRYANI from './lenten/ovoschnoe-biryani.json'
import MUDZHADARA from './lenten/mudzhadara.json'
import KOSHARI from './lenten/koshari.json'
import GRECHNEVYE_KOTLETY_S_KAPUSTOY from './lenten/grechnevye-kotlety-s-kapustoy.json'
import FASOLEVYE_KOTLETY_S_MORKOVYU from './lenten/fasolevye-kotlety-s-morkovyu.json'
import OVSYANYE_KOTLETY_S_GRIBAMI from './lenten/ovsyanye-kotlety-s-gribami.json'
import PSHENNYE_BITOCHKI_S_TYKVOY from './lenten/pshennye-bitochki-s-tykvoy.json'
import KABACHKOVYE_OLADI_BEZ_YAITS from './lenten/kabachkovye-oladi-bez-yaits.json'
import KARTOFELNYE_ZRAZY_S_GRIBAMI from './lenten/kartofelnye-zrazy-s-gribami.json'
import VARENIKI_S_GRIBAMI from './lenten/vareniki-s-gribami.json'
import VARENIKI_S_VISHNEY from './lenten/vareniki-s-vishney.json'
import POSTNYE_PELMENI_S_CHECHEVITSEY from './lenten/postnye-pelmeni-s-chechevitsey.json'
import CHECHEVICHNYY_SOUS_BOLONEZE from './lenten/chechevichnyy-sous-boloneze.json'
import GRIBY_PO_STROGANOVSKI from './lenten/griby-po-stroganovski.json'
import ADZHAPSANDALI from './lenten/adzhapsandali.json'
import LOBIANI_S_FASOLYU from './lenten/lobiani-s-fasolyu.json'
import POSTNYY_BORSCH_S_CHERNOSLIVOM from './lenten/postnyy-borsch-s-chernoslivom.json'
import SCHI_IZ_KVASHENOY_KAPUSTY_S_GRIBAMI from './lenten/schi-iz-kvashenoy-kapusty-s-gribami.json'
import GRIBNAYA_SOLYANKA_S_KAPUSTOY from './lenten/gribnaya-solyanka-s-kapustoy.json'
import POSTNYY_RASSOLNIK_S_GRIBAMI from './lenten/postnyy-rassolnik-s-gribami.json'
import MEKSIKANSKIY_FASOLEVYY_SUP from './lenten/meksikanskiy-fasolevyy-sup.json'
import SALAT_S_CHECHEVITSEY_I_OGURTSOM from './lenten/salat-s-chechevitsey-i-ogurtsom.json'
import MORKOV_PO_KOREYSKI from './lenten/morkov-po-koreyski.json'
import BITYE_OGURTSY_S_CHESNOKOM from './lenten/bitye-ogurtsy-s-chesnokom.json'
import MARINOVANNAYA_KAPUSTA_SO_SVEKLOY from './lenten/marinovannaya-kapusta-so-svekloy.json'
import PASHTET_IZ_MORKOVI_I_OREHOV from './lenten/pashtet-iz-morkovi-i-orehov.json'
import SVEKOLNYY_DIP_S_TAHINI from './lenten/svekolnyy-dip-s-tahini.json'
import SKORDALIYA_KARTOFELNAYA from './lenten/skordaliya-kartofelnaya.json'
import GYUVECH_OVOSCHNOY from './lenten/gyuvech-ovoschnoy.json'
import POMIDORY_S_BULGUROM_V_DUHOVKE from './lenten/pomidory-s-bulgurom-v-duhovke.json'
import GOLUBTSY_S_RISOM_I_GRIBAMI from './lenten/golubtsy-s-risom-i-gribami.json'
import DOLMA_S_RISOM_I_IZYUMOM from './lenten/dolma-s-risom-i-izyumom.json'
import SHAMPINONY_S_RISOM_I_OREHAMI from './lenten/shampinony-s-risom-i-orehami.json'
import PASTUSHIY_PIROG_S_CHECHEVITSEY from './lenten/pastushiy-pirog-s-chechevitsey.json'
import POSTNAYA_MUSAKA_S_NUTOM from './lenten/postnaya-musaka-s-nutom.json'
import TOFU_GUNBAO from './lenten/tofu-gunbao.json'
import TOFU_V_APELSINOVOM_SOUSE from './lenten/tofu-v-apelsinovom-souse.json'
import BAKLAZHANY_S_MISO_GLAZURYU from './lenten/baklazhany-s-miso-glazuryu.json'
import EDAMAME_S_CHESNOKOM_I_CHILI from './lenten/edamame-s-chesnokom-i-chili.json'
import POLENTA_S_GRIBNYM_RAGU from './lenten/polenta-s-gribnym-ragu.json'
import KARTOFEL_S_BELOY_FASOLYU_PO_DEREVENSKI from './lenten/kartofel-s-beloy-fasolyu-po-derevenski.json'
import RIS_S_ANANASOM_I_KESHYU from './lenten/ris-s-ananasom-i-keshyu.json'
import CHECHEVICHNYY_SALAT_S_PECHENOY_MORKOVYU from './lenten/chechevichnyy-salat-s-pechenoy-morkovyu.json'

import { withAssetPath } from '@/lib/withAssetPath'

export const LENTEN: Recipe[] = [
  PLOV_S_GRIBAMI,
  KAPUSTA_S_GRIBAMI_I_CHERNOSLIVOM,
  CHANA_MASALA,
  DAL_IZ_ZHELTOY_CHECHEVITSY,
  RADZHMA_KRASNAYA_FASOL_KARRI,
  ALU_GOBI,
  BAYGAN_BHARTA,
  OVOSCHNOE_BIRYANI,
  MUDZHADARA,
  KOSHARI,
  GRECHNEVYE_KOTLETY_S_KAPUSTOY,
  FASOLEVYE_KOTLETY_S_MORKOVYU,
  OVSYANYE_KOTLETY_S_GRIBAMI,
  PSHENNYE_BITOCHKI_S_TYKVOY,
  KABACHKOVYE_OLADI_BEZ_YAITS,
  KARTOFELNYE_ZRAZY_S_GRIBAMI,
  VARENIKI_S_GRIBAMI,
  VARENIKI_S_VISHNEY,
  POSTNYE_PELMENI_S_CHECHEVITSEY,
  CHECHEVICHNYY_SOUS_BOLONEZE,
  GRIBY_PO_STROGANOVSKI,
  ADZHAPSANDALI,
  LOBIANI_S_FASOLYU,
  POSTNYY_BORSCH_S_CHERNOSLIVOM,
  SCHI_IZ_KVASHENOY_KAPUSTY_S_GRIBAMI,
  GRIBNAYA_SOLYANKA_S_KAPUSTOY,
  POSTNYY_RASSOLNIK_S_GRIBAMI,
  MEKSIKANSKIY_FASOLEVYY_SUP,
  SALAT_S_CHECHEVITSEY_I_OGURTSOM,
  MORKOV_PO_KOREYSKI,
  BITYE_OGURTSY_S_CHESNOKOM,
  MARINOVANNAYA_KAPUSTA_SO_SVEKLOY,
  PASHTET_IZ_MORKOVI_I_OREHOV,
  SVEKOLNYY_DIP_S_TAHINI,
  SKORDALIYA_KARTOFELNAYA,
  GYUVECH_OVOSCHNOY,
  POMIDORY_S_BULGUROM_V_DUHOVKE,
  GOLUBTSY_S_RISOM_I_GRIBAMI,
  DOLMA_S_RISOM_I_IZYUMOM,
  SHAMPINONY_S_RISOM_I_OREHAMI,
  PASTUSHIY_PIROG_S_CHECHEVITSEY,
  POSTNAYA_MUSAKA_S_NUTOM,
  TOFU_GUNBAO,
  TOFU_V_APELSINOVOM_SOUSE,
  BAKLAZHANY_S_MISO_GLAZURYU,
  EDAMAME_S_CHESNOKOM_I_CHILI,
  POLENTA_S_GRIBNYM_RAGU,
  KARTOFEL_S_BELOY_FASOLYU_PO_DEREVENSKI,
  RIS_S_ANANASOM_I_KESHYU,
  CHECHEVICHNYY_SALAT_S_PECHENOY_MORKOVYU,
].map(item => withAssetPath<Recipe>(item))
