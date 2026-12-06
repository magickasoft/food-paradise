import type { Recipe } from './recipes'
import KARTOFELNOE_PYURE_KLASSICHESKOE from './side-dishes/kartofelnoe-pyure-klassicheskoe.json'
import KARTOFEL_DYUSHES from './side-dishes/kartofel-dyushes.json'
import KARTOFEL_PO_DEREVENSKI from './side-dishes/kartofel-po-derevenski.json'
import RAZDAVLENNYY_KARTOFEL_S_HRUSTYASCHEY_KOROCHKOY from './side-dishes/razdavlennyy-kartofel-s-hrustyaschey-korochkoy.json'
import KARTOFEL_FONDAN from './side-dishes/kartofel-fondan.json'
import RESHTI_KARTOFELNYE from './side-dishes/reshti-kartofelnye.json'
import KARTOFEL_FRI_DVOYNOY_OBZHARKI from './side-dishes/kartofel-fri-dvoynoy-obzharki.json'
import KARTOFEL_DOFIN from './side-dishes/kartofel-dofin.json'
import NOKKI_S_SHALFEYNYM_MASLOM from './side-dishes/nokki-s-shalfeynym-maslom.json'
import PYURE_IZ_KORNYA_SELDEREYA from './side-dishes/pyure-iz-kornya-seldereya.json'
import PYURE_IZ_PASTERNAKA from './side-dishes/pyure-iz-pasternaka.json'
import GOROHOVOE_PYURE_IZ_ZHELTOGO_GOROHA from './side-dishes/gorohovoe-pyure-iz-zheltogo-goroha.json'
import PYURE_IZ_ZELENOGO_GOROSHKA_S_MYATOY from './side-dishes/pyure-iz-zelenogo-goroshka-s-myatoy.json'
import MORKOVNOE_PYURE_S_IMBIREM from './side-dishes/morkovnoe-pyure-s-imbirem.json'
import PYURE_IZ_BATATA from './side-dishes/pyure-iz-batata.json'
import TYKVENNOE_PYURE_S_ROZMARINOM from './side-dishes/tykvennoe-pyure-s-rozmarinom.json'
import RASSYPCHATYY_RIS_BASMATI from './side-dishes/rassypchatyy-ris-basmati.json'
import KOKOSOVYY_RIS from './side-dishes/kokosovyy-ris.json'
import RIS_S_LAYMOM_I_KINZOY from './side-dishes/ris-s-laymom-i-kinzoy.json'
import RIS_PO_MEKSIKANSKI from './side-dishes/ris-po-meksikanski.json'
import RIS_S_VERMISHELYU_PO_TURETSKI from './side-dishes/ris-s-vermishelyu-po-turetski.json'
import RIZI_E_BIZI from './side-dishes/rizi-e-bizi.json'
import PERLOTTO_S_BELYMI_GRIBAMI from './side-dishes/perlotto-s-belymi-gribami.json'
import BULGUR_S_VERMISHELYU from './side-dishes/bulgur-s-vermishelyu.json'
import KUSKUS_S_IZYUMOM_I_MINDALEM from './side-dishes/kuskus-s-izyumom-i-mindalem.json'
import POLBA_S_GRIBAMI_I_TIMYANOM from './side-dishes/polba-s-gribami-i-timyanom.json'
import GRECHKA_RASSYPCHATAYA_SO_SLIVOCHNYM_MASLOM from './side-dishes/grechka-rassypchataya-so-slivochnym-maslom.json'
import PSHENO_S_ZHARENYM_LUKOM from './side-dishes/psheno-s-zharenym-lukom.json'
import PTITIM_S_OVOSCHAMI from './side-dishes/ptitim-s-ovoschami.json'
import KINOA_SO_SHPINATOM_I_VYALENYMI_TOMATAMI from './side-dishes/kinoa-so-shpinatom-i-vyalenymi-tomatami.json'
import FRANTSUZSKAYA_CHECHEVITSA_S_OVOSCHAMI from './side-dishes/frantsuzskaya-chechevitsa-s-ovoschami.json'
import FASOL_GIGANTES_V_TOMATAH from './side-dishes/fasol-gigantes-v-tomatah.json'
import ZELENAYA_FASOL_S_MINDALEM from './side-dishes/zelenaya-fasol-s-mindalem.json'
import ZELENYY_GOROSHEK_PO_FRANTSUZSKI from './side-dishes/zelenyy-goroshek-po-frantsuzski.json'
import MORKOV_V_APELSINOVOY_GLAZURI from './side-dishes/morkov-v-apelsinovoy-glazuri.json'
import KRASNOKOCHANNAYA_KAPUSTA_S_YABLOKAMI from './side-dishes/krasnokochannaya-kapusta-s-yablokami.json'
import BRYUSSELSKAYA_KAPUSTA_S_BEKONOM from './side-dishes/bryusselskaya-kapusta-s-bekonom.json'
import RIS_IZ_TSVETNOY_KAPUSTY from './side-dishes/ris-iz-tsvetnoy-kapusty.json'
import LENTY_TSUKINI_S_LIMONNYM_MASLOM from './side-dishes/lenty-tsukini-s-limonnym-maslom.json'
import SVEKLA_S_BALZAMICHESKOY_GLAZURYU from './side-dishes/svekla-s-balzamicheskoy-glazuryu.json'
import SHAMPINONY_S_CHESNOCHNYM_MASLOM from './side-dishes/shampinony-s-chesnochnym-maslom.json'
import LUK_POREY_V_GORCHICHNOM_SOUSE from './side-dishes/luk-porey-v-gorchichnom-souse.json'
import PASTERNAK_V_MEDOVOY_GLAZURI from './side-dishes/pasternak-v-medovoy-glazuri.json'
import REPA_ZAPECHENNAYA_S_CHESNOKOM from './side-dishes/repa-zapechennaya-s-chesnokom.json'
import ZHARENYE_KVADRATIKI_POLENTY from './side-dishes/zharenye-kvadratiki-polenty.json'
import SHPINAT_V_SLIVKAH from './side-dishes/shpinat-v-slivkah.json'
import ZHARENAYA_KAPUSTA_S_TMINOM from './side-dishes/zharenaya-kapusta-s-tminom.json'
import BAKLAZHANY_V_KRAHMALNOY_KOROCHKE from './side-dishes/baklazhany-v-krahmalnoy-korochke.json'
import SPARZHA_S_GRIBAMI_NA_SKOVORODE from './side-dishes/sparzha-s-gribami-na-skovorode.json'
import STRUCHKOVAYA_FASOL_V_TOMATAH from './side-dishes/struchkovaya-fasol-v-tomatah.json'

import { withAssetPath } from '@/lib/withAssetPath'

export const SIDE_DISHES: Recipe[] = [
  KARTOFELNOE_PYURE_KLASSICHESKOE,
  KARTOFEL_DYUSHES,
  KARTOFEL_PO_DEREVENSKI,
  RAZDAVLENNYY_KARTOFEL_S_HRUSTYASCHEY_KOROCHKOY,
  KARTOFEL_FONDAN,
  RESHTI_KARTOFELNYE,
  KARTOFEL_FRI_DVOYNOY_OBZHARKI,
  KARTOFEL_DOFIN,
  NOKKI_S_SHALFEYNYM_MASLOM,
  PYURE_IZ_KORNYA_SELDEREYA,
  PYURE_IZ_PASTERNAKA,
  GOROHOVOE_PYURE_IZ_ZHELTOGO_GOROHA,
  PYURE_IZ_ZELENOGO_GOROSHKA_S_MYATOY,
  MORKOVNOE_PYURE_S_IMBIREM,
  PYURE_IZ_BATATA,
  TYKVENNOE_PYURE_S_ROZMARINOM,
  RASSYPCHATYY_RIS_BASMATI,
  KOKOSOVYY_RIS,
  RIS_S_LAYMOM_I_KINZOY,
  RIS_PO_MEKSIKANSKI,
  RIS_S_VERMISHELYU_PO_TURETSKI,
  RIZI_E_BIZI,
  PERLOTTO_S_BELYMI_GRIBAMI,
  BULGUR_S_VERMISHELYU,
  KUSKUS_S_IZYUMOM_I_MINDALEM,
  POLBA_S_GRIBAMI_I_TIMYANOM,
  GRECHKA_RASSYPCHATAYA_SO_SLIVOCHNYM_MASLOM,
  PSHENO_S_ZHARENYM_LUKOM,
  PTITIM_S_OVOSCHAMI,
  KINOA_SO_SHPINATOM_I_VYALENYMI_TOMATAMI,
  FRANTSUZSKAYA_CHECHEVITSA_S_OVOSCHAMI,
  FASOL_GIGANTES_V_TOMATAH,
  ZELENAYA_FASOL_S_MINDALEM,
  ZELENYY_GOROSHEK_PO_FRANTSUZSKI,
  MORKOV_V_APELSINOVOY_GLAZURI,
  KRASNOKOCHANNAYA_KAPUSTA_S_YABLOKAMI,
  BRYUSSELSKAYA_KAPUSTA_S_BEKONOM,
  RIS_IZ_TSVETNOY_KAPUSTY,
  LENTY_TSUKINI_S_LIMONNYM_MASLOM,
  SVEKLA_S_BALZAMICHESKOY_GLAZURYU,
  SHAMPINONY_S_CHESNOCHNYM_MASLOM,
  LUK_POREY_V_GORCHICHNOM_SOUSE,
  PASTERNAK_V_MEDOVOY_GLAZURI,
  REPA_ZAPECHENNAYA_S_CHESNOKOM,
  ZHARENYE_KVADRATIKI_POLENTY,
  SHPINAT_V_SLIVKAH,
  ZHARENAYA_KAPUSTA_S_TMINOM,
  BAKLAZHANY_V_KRAHMALNOY_KOROCHKE,
  SPARZHA_S_GRIBAMI_NA_SKOVORODE,
  STRUCHKOVAYA_FASOL_V_TOMATAH,
].map(item => withAssetPath<Recipe>(item))
