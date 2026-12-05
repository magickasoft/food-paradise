import type { Recipe } from './recipes'
import DOMASHNIY_BELYY_HLEB from './baking/domashniy-belyy-hleb.json'
import RZHANO_PSHENICHNYY_HLEB_S_SEMECHKAMI from './baking/rzhano-pshenichnyy-hleb-s-semechkami.json'
import FOKACHCHA_S_ROZMARINOM from './baking/fokachcha-s-rozmarinom.json'
import CHIABATTA_DOMASHNYAYA from './baking/chiabatta-domashnyaya.json'
import FRANTSUZSKIY_BAGET from './baking/frantsuzskiy-baget.json'
import PITY_S_KARMASHKOM from './baking/pity-s-karmashkom.json'
import TURETSKIE_SIMITY from './baking/turetskie-simity.json'
import BEYGLY_S_KUNZHUTOM from './baking/beygly-s-kunzhutom.json'
import MOLOCHNYE_BULOCHKI from './baking/molochnye-bulochki.json'
import BULOCHKI_S_KORITSEY_I_SYRNOY_GLAZURYU from './baking/bulochki-s-koritsey-i-syrnoy-glazuryu.json'
import MAKOVYY_RULET from './baking/makovyy-rulet.json'
import VATRUSHKI_S_TVOROGOM from './baking/vatrushki-s-tvorogom.json'
import SOCHNIKI_S_TVOROGOM from './baking/sochniki-s-tvorogom.json'
import MOSKOVSKIE_PLYUSHKI_S_SAHAROM from './baking/moskovskie-plyushki-s-saharom.json'
import SYRNYE_SKONY from './baking/syrnye-skony.json'
import DROZHZHEVOY_PIROG_S_KAPUSTOY from './baking/drozhzhevoy-pirog-s-kapustoy.json'
import RYBNYY_PIROG_S_RISOM from './baking/rybnyy-pirog-s-risom.json'
import PIROG_S_KURITSEY_I_GRIBAMI from './baking/pirog-s-kuritsey-i-gribami.json'
import KURNIK_S_BLINAMI from './baking/kurnik-s-blinami.json'
import KULEBYAKA_S_LOSOSEM from './baking/kulebyaka-s-lososem.json'
import KISH_LOREN from './baking/kish-loren.json'
import OSETINSKIY_PIROG_S_KARTOFELEM_I_SYROM from './baking/osetinskiy-pirog-s-kartofelem-i-syrom.json'
import HACHAPURI_PO_IMERETINSKI from './baking/hachapuri-po-imeretinski.json'
import LENIVAYA_ACHMA_IZ_LAVASHA from './baking/lenivaya-achma-iz-lavasha.json'
import SAMSA_S_GOVYADINOY from './baking/samsa-s-govyadinoy.json'
import ECHPOCHMAK_S_MYASOM_I_KARTOFELEM from './baking/echpochmak-s-myasom-i-kartofelem.json'
import RASSTEGAI_S_RYBOY from './baking/rasstegai-s-ryboy.json'
import PIROZHKI_S_KARTOFELEM_V_DUHOVKE from './baking/pirozhki-s-kartofelem-v-duhovke.json'
import PIROZHKI_S_KAPUSTOY_I_YAYTSOM from './baking/pirozhki-s-kapustoy-i-yaytsom.json'
import PECHENYE_PIROZHKI_S_YABLOKAMI from './baking/pechenye-pirozhki-s-yablokami.json'
import SLOYKI_S_VISHNEY from './baking/sloyki-s-vishney.json'
import SLOYKI_S_YABLOKAMI from './baking/sloyki-s-yablokami.json'
import SLOENYE_ULITKI_S_SHOKOLADOM from './baking/sloenye-ulitki-s-shokoladom.json'
import SLOYKI_S_GRUSHEY_I_MINDALNYM_KREMOM from './baking/sloyki-s-grushey-i-mindalnym-kremom.json'
import CHESNOCHNYE_PAMPUSHKI from './baking/chesnochnye-pampushki.json'
import MAFFINY_S_CHERNIKOY from './baking/maffiny-s-chernikoy.json'
import KEKS_STOLICHNYY from './baking/keks-stolichnyy.json'
import MANNIK_NA_KEFIRE from './baking/mannik-na-kefire.json'
import KOROLEVSKAYA_VATRUSHKA from './baking/korolevskaya-vatrushka.json'
import TERTYY_PIROG_S_VARENEM from './baking/tertyy-pirog-s-varenem.json'
import TSVETAEVSKIY_YABLOCHNYY_PIROG from './baking/tsvetaevskiy-yablochnyy-pirog.json'
import TART_TATEN_S_YABLOKAMI from './baking/tart-taten-s-yablokami.json'
import PAHLAVA_IZ_TESTA_FILO from './baking/pahlava-iz-testa-filo.json'
import BISKOTTI_S_MINDALEM from './baking/biskotti-s-mindalem.json'
import KURABE_S_DZHEMOM from './baking/kurabe-s-dzhemom.json'
import PECHENE_SAVOYARDI from './baking/pechene-savoyardi.json'
import OVSYANYE_BATONCHIKI_S_KURAGOY from './baking/ovsyanye-batonchiki-s-kuragoy.json'
import PESOCHNOE_PECHENE_SABLE from './baking/pesochnoe-pechene-sable.json'
import PECHENE_MADLEN from './baking/pechene-madlen.json'
import FINANSE_S_MALINOY from './baking/finanse-s-malinoy.json'

import { withAssetPath } from '@/lib/withAssetPath'

export const BAKING: Recipe[] = [
  DOMASHNIY_BELYY_HLEB,
  RZHANO_PSHENICHNYY_HLEB_S_SEMECHKAMI,
  FOKACHCHA_S_ROZMARINOM,
  CHIABATTA_DOMASHNYAYA,
  FRANTSUZSKIY_BAGET,
  PITY_S_KARMASHKOM,
  TURETSKIE_SIMITY,
  BEYGLY_S_KUNZHUTOM,
  MOLOCHNYE_BULOCHKI,
  BULOCHKI_S_KORITSEY_I_SYRNOY_GLAZURYU,
  MAKOVYY_RULET,
  VATRUSHKI_S_TVOROGOM,
  SOCHNIKI_S_TVOROGOM,
  MOSKOVSKIE_PLYUSHKI_S_SAHAROM,
  SYRNYE_SKONY,
  DROZHZHEVOY_PIROG_S_KAPUSTOY,
  RYBNYY_PIROG_S_RISOM,
  PIROG_S_KURITSEY_I_GRIBAMI,
  KURNIK_S_BLINAMI,
  KULEBYAKA_S_LOSOSEM,
  KISH_LOREN,
  OSETINSKIY_PIROG_S_KARTOFELEM_I_SYROM,
  HACHAPURI_PO_IMERETINSKI,
  LENIVAYA_ACHMA_IZ_LAVASHA,
  SAMSA_S_GOVYADINOY,
  ECHPOCHMAK_S_MYASOM_I_KARTOFELEM,
  RASSTEGAI_S_RYBOY,
  PIROZHKI_S_KARTOFELEM_V_DUHOVKE,
  PIROZHKI_S_KAPUSTOY_I_YAYTSOM,
  PECHENYE_PIROZHKI_S_YABLOKAMI,
  SLOYKI_S_VISHNEY,
  SLOYKI_S_YABLOKAMI,
  SLOENYE_ULITKI_S_SHOKOLADOM,
  SLOYKI_S_GRUSHEY_I_MINDALNYM_KREMOM,
  CHESNOCHNYE_PAMPUSHKI,
  MAFFINY_S_CHERNIKOY,
  KEKS_STOLICHNYY,
  MANNIK_NA_KEFIRE,
  KOROLEVSKAYA_VATRUSHKA,
  TERTYY_PIROG_S_VARENEM,
  TSVETAEVSKIY_YABLOCHNYY_PIROG,
  TART_TATEN_S_YABLOKAMI,
  PAHLAVA_IZ_TESTA_FILO,
  BISKOTTI_S_MINDALEM,
  KURABE_S_DZHEMOM,
  PECHENE_SAVOYARDI,
  OVSYANYE_BATONCHIKI_S_KURAGOY,
  PESOCHNOE_PECHENE_SABLE,
  PECHENE_MADLEN,
  FINANSE_S_MALINOY,
].map(item => withAssetPath<Recipe>(item))
