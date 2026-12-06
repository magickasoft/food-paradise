import type { Recipe } from './recipes'
import KLUBNICHNOE_VARENE from './preserves/klubnichnoe-varene.json'
import MALINOVYY_DZHEM_BEZ_KOSTOCHEK from './preserves/malinovyy-dzhem-bez-kostochek.json'
import VARENE_IZ_CHERNOY_SMORODINY from './preserves/varene-iz-chernoy-smorodiny.json'
import ZHELE_IZ_KRASNOY_SMORODINY from './preserves/zhele-iz-krasnoy-smorodiny.json'
import ABRIKOSOVYY_DZHEM from './preserves/abrikosovyy-dzhem.json'
import VISHNEVOE_VARENE_BEZ_KOSTOCHEK from './preserves/vishnevoe-varene-bez-kostochek.json'
import SLIVOVOE_POVIDLO from './preserves/slivovoe-povidlo.json'
import YABLOCHNOE_POVIDLO from './preserves/yablochnoe-povidlo.json'
import GRUSHEVOE_VARENE_S_LIMONOM from './preserves/grushevoe-varene-s-limonom.json'
import PERSIKOVYY_DZHEM from './preserves/persikovyy-dzhem.json'
import CHERNICHNYY_DZHEM from './preserves/chernichnyy-dzhem.json'
import VARENE_IZ_KRYZHOVNIKA from './preserves/varene-iz-kryzhovnika.json'
import BRUSNICHNOE_VARENE_S_YABLOKAMI from './preserves/brusnichnoe-varene-s-yablokami.json'
import KLYUKVENNYY_KONFITYUR_S_APELSINOM from './preserves/klyukvennyy-konfityur-s-apelsinom.json'
import OBLEPIHOVOE_ZHELE from './preserves/oblepihovoe-zhele.json'
import AYVOVOE_VARENE_DOLKAMI from './preserves/ayvovoe-varene-dolkami.json'
import INZHIRNOE_VARENE from './preserves/inzhirnoe-varene.json'
import APELSINOVYY_MARMELAD_DLYA_TOSTOV from './preserves/apelsinovyy-marmelad-dlya-tostov.json'
import EZHEVICHNOE_VARENE from './preserves/ezhevichnoe-varene.json'
import REVENEVYY_DZHEM_S_KLUBNIKOY from './preserves/revenevyy-dzhem-s-klubnikoy.json'
import MALOSOLNYE_OGURTSY_S_UKROPOM from './preserves/malosolnye-ogurtsy-s-ukropom.json'
import OGURTSY_V_UKSUSNOM_MARINADE_DLYA_HOLODILNIKA from './preserves/ogurtsy-v-uksusnom-marinade-dlya-holodilnika.json'
import MARINOVANNYE_TOMATY_CHERRI from './preserves/marinovannye-tomaty-cherri.json'
import MARINOVANNYY_CHESNOK_ZUBCHIKAMI from './preserves/marinovannyy-chesnok-zubchikami.json'
import MARINOVANNYY_KRASNYY_LUK from './preserves/marinovannyy-krasnyy-luk.json'
import KVASHENAYA_KAPUSTA_KLASSICHESKAYA from './preserves/kvashenaya-kapusta-klassicheskaya.json'
import LECHO_IZ_SLADKOGO_PERTSA from './preserves/lecho-iz-sladkogo-pertsa.json'
import KABACHKOVAYA_IKRA from './preserves/kabachkovaya-ikra.json'
import BAKLAZHANNAYA_IKRA_IZ_PECHENYH_OVOSCHEY from './preserves/baklazhannaya-ikra-iz-pechenyh-ovoschey.json'
import SVEKOLNAYA_IKRA from './preserves/svekolnaya-ikra.json'
import GRIBNAYA_IKRA_DLYA_ZAMOROZKI from './preserves/gribnaya-ikra-dlya-zamorozki.json'
import PECHENYY_PERETS_V_UKSUSNOM_MARINADE from './preserves/pechenyy-perets-v-uksusnom-marinade.json'
import BAKLAZHANY_OGONEK from './preserves/baklazhany-ogonek.json'
import DUNAYSKIY_OVOSCHNOY_SALAT from './preserves/dunayskiy-ovoschnoy-salat.json'
import OVOSCHNAYA_ZAGOTOVKA_S_RISOM from './preserves/ovoschnaya-zagotovka-s-risom.json'
import PIKULI_IZ_TSVETNOY_KAPUSTY from './preserves/pikuli-iz-tsvetnoy-kapusty.json'
import BORSCHEVAYA_ZAPRAVKA_DLYA_MOROZILNIKA from './preserves/borschevaya-zapravka-dlya-morozilnika.json'
import ZAPRAVKA_DLYA_RASSOLNIKA_S_PERLOVKOY from './preserves/zapravka-dlya-rassolnika-s-perlovkoy.json'
import TOMATNYY_SOK_S_MYAKOTYU_DLYA_ZAMOROZKI from './preserves/tomatnyy-sok-s-myakotyu-dlya-zamorozki.json'
import DOMASHNYAYA_TOMATNAYA_PASTA from './preserves/domashnyaya-tomatnaya-pasta.json'
import VYALENYE_TOMATY_DLYA_MOROZILNIKA from './preserves/vyalenye-tomaty-dlya-morozilnika.json'
import YABLOCHNAYA_NACHINKA_DLYA_PIROGOV from './preserves/yablochnaya-nachinka-dlya-pirogov.json'
import VISHNEVAYA_NACHINKA_DLYA_VYPECHKI from './preserves/vishnevaya-nachinka-dlya-vypechki.json'
import TYKVENNOE_PYURE_DLYA_ZAMOROZKI from './preserves/tykvennoe-pyure-dlya-zamorozki.json'
import OVOSCHNAYA_SMES_DLYA_SUPA from './preserves/ovoschnaya-smes-dlya-supa.json'
import VISHNEVYY_KOMPOT_DLYA_ZAMOROZKI from './preserves/vishnevyy-kompot-dlya-zamorozki.json'
import ABRIKOSOVYY_KOMPOT_DLYA_MOROZILNIKA from './preserves/abrikosovyy-kompot-dlya-morozilnika.json'
import KLUBNICHNYY_SIROP from './preserves/klubnichnyy-sirop.json'
import MALINOVYY_SIROP_BEZ_KOSTOCHEK from './preserves/malinovyy-sirop-bez-kostochek.json'
import LIMONY_PROTERTYE_S_SAHAROM from './preserves/limony-protertye-s-saharom.json'

import { withAssetPath } from '@/lib/withAssetPath'

export const PRESERVES: Recipe[] = [
  KLUBNICHNOE_VARENE,
  MALINOVYY_DZHEM_BEZ_KOSTOCHEK,
  VARENE_IZ_CHERNOY_SMORODINY,
  ZHELE_IZ_KRASNOY_SMORODINY,
  ABRIKOSOVYY_DZHEM,
  VISHNEVOE_VARENE_BEZ_KOSTOCHEK,
  SLIVOVOE_POVIDLO,
  YABLOCHNOE_POVIDLO,
  GRUSHEVOE_VARENE_S_LIMONOM,
  PERSIKOVYY_DZHEM,
  CHERNICHNYY_DZHEM,
  VARENE_IZ_KRYZHOVNIKA,
  BRUSNICHNOE_VARENE_S_YABLOKAMI,
  KLYUKVENNYY_KONFITYUR_S_APELSINOM,
  OBLEPIHOVOE_ZHELE,
  AYVOVOE_VARENE_DOLKAMI,
  INZHIRNOE_VARENE,
  APELSINOVYY_MARMELAD_DLYA_TOSTOV,
  EZHEVICHNOE_VARENE,
  REVENEVYY_DZHEM_S_KLUBNIKOY,
  MALOSOLNYE_OGURTSY_S_UKROPOM,
  OGURTSY_V_UKSUSNOM_MARINADE_DLYA_HOLODILNIKA,
  MARINOVANNYE_TOMATY_CHERRI,
  MARINOVANNYY_CHESNOK_ZUBCHIKAMI,
  MARINOVANNYY_KRASNYY_LUK,
  KVASHENAYA_KAPUSTA_KLASSICHESKAYA,
  LECHO_IZ_SLADKOGO_PERTSA,
  KABACHKOVAYA_IKRA,
  BAKLAZHANNAYA_IKRA_IZ_PECHENYH_OVOSCHEY,
  SVEKOLNAYA_IKRA,
  GRIBNAYA_IKRA_DLYA_ZAMOROZKI,
  PECHENYY_PERETS_V_UKSUSNOM_MARINADE,
  BAKLAZHANY_OGONEK,
  DUNAYSKIY_OVOSCHNOY_SALAT,
  OVOSCHNAYA_ZAGOTOVKA_S_RISOM,
  PIKULI_IZ_TSVETNOY_KAPUSTY,
  BORSCHEVAYA_ZAPRAVKA_DLYA_MOROZILNIKA,
  ZAPRAVKA_DLYA_RASSOLNIKA_S_PERLOVKOY,
  TOMATNYY_SOK_S_MYAKOTYU_DLYA_ZAMOROZKI,
  DOMASHNYAYA_TOMATNAYA_PASTA,
  VYALENYE_TOMATY_DLYA_MOROZILNIKA,
  YABLOCHNAYA_NACHINKA_DLYA_PIROGOV,
  VISHNEVAYA_NACHINKA_DLYA_VYPECHKI,
  TYKVENNOE_PYURE_DLYA_ZAMOROZKI,
  OVOSCHNAYA_SMES_DLYA_SUPA,
  VISHNEVYY_KOMPOT_DLYA_ZAMOROZKI,
  ABRIKOSOVYY_KOMPOT_DLYA_MOROZILNIKA,
  KLUBNICHNYY_SIROP,
  MALINOVYY_SIROP_BEZ_KOSTOCHEK,
  LIMONY_PROTERTYE_S_SAHAROM,
].map(item => withAssetPath<Recipe>(item))
