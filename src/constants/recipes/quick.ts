import type { Recipe } from './recipes'
import STRAPATSADA_S_FETOY from './quick/strapatsada-s-fetoy.json'
import ZELENAYA_SHAKSHUKA from './quick/zelenaya-shakshuka.json'
import TAMAGOYAKI from './quick/tamagoyaki.json'
import KOREYSKIY_PAROVOY_OMLET from './quick/koreyskiy-parovoy-omlet.json'
import KITAYSKIY_YAICHNYY_SUP_S_TOMATAMI from './quick/kitayskiy-yaichnyy-sup-s-tomatami.json'
import KITAYSKAYA_YAICHNITSA_S_POMIDORAMI from './quick/kitayskaya-yaichnitsa-s-pomidorami.json'
import RIS_PO_KANTONSKI_S_VETCHINOY from './quick/ris-po-kantonski-s-vetchinoy.json'
import ZHARENYY_RIS_S_KIMCHI from './quick/zharenyy-ris-s-kimchi.json'
import BYSTRYE_OGURTSY_S_KOCHUDZHANOM from './quick/bystrye-ogurtsy-s-kochudzhanom.json'
import BULGUR_S_TOMATAMI_I_BRYNZOY from './quick/bulgur-s-tomatami-i-brynzoy.json'
import KUSKUS_S_TUNTSOM_I_OLIVKAMI from './quick/kuskus-s-tuntsom-i-olivkami.json'
import KUSKUS_S_KURITSEY_I_KURAGOY from './quick/kuskus-s-kuritsey-i-kuragoy.json'
import SALAT_S_KINOA_I_GRANATOM from './quick/salat-s-kinoa-i-granatom.json'
import SALAT_S_NUTOM_I_FETOY from './quick/salat-s-nutom-i-fetoy.json'
import SALAT_IZ_BELOY_FASOLI_S_REDISOM from './quick/salat-iz-beloy-fasoli-s-redisom.json'
import NAMAZKA_IZ_TUNTSA_I_FASOLI from './quick/namazka-iz-tuntsa-i-fasoli.json'
import POMIDORY_S_NACHINKOY_IZ_TUNTSA from './quick/pomidory-s-nachinkoy-iz-tuntsa.json'
import YAYTSA_S_KOPCHENOY_SKUMBRIEY from './quick/yaytsa-s-kopchenoy-skumbriey.json'
import KLUBNYY_SENDVICH from './quick/klubnyy-sendvich.json'
import SENDVICH_RUBEN from './quick/sendvich-ruben.json'
import SENDVICH_MONTE_KRISTO from './quick/sendvich-monte-kristo.json'
import TUNA_MELT from './quick/tuna-melt.json'
import BEYGLY_S_PASTRAMI from './quick/beygly-s-pastrami.json'
import PANINI_S_INDEYKOY_I_MOTSARELLOY from './quick/panini-s-indeykoy-i-motsarelloy.json'
import TORTILYA_ROLLY_S_TUNTSOM from './quick/tortilya-rolly-s-tuntsom.json'
import KESADILYA_S_FASOLYU_I_KUKURUZOY from './quick/kesadilya-s-fasolyu-i-kukuruzoy.json'
import TAKO_S_KREVETKAMI from './quick/tako-s-krevetkami.json'
import TAKO_S_GOVYAZHIM_FARSHEM from './quick/tako-s-govyazhim-farshem.json'
import PITA_S_FALAFELEM_I_OVOSCHAMI from './quick/pita-s-falafelem-i-ovoschami.json'
import DOMASHNYAYA_SHAURMA_S_KURITSEY from './quick/domashnyaya-shaurma-s-kuritsey.json'
import GIROS_S_KURITSEY from './quick/giros-s-kuritsey.json'
import SALAT_FATTUSH from './quick/salat-fattush.json'
import SALAT_S_MANGO_I_KURITSEY from './quick/salat-s-mango-i-kuritsey.json'
import SALAT_S_PERSIKOM_I_BURRATOY from './quick/salat-s-persikom-i-burratoy.json'
import SALAT_S_ARBUZOM_I_FETOY from './quick/salat-s-arbuzom-i-fetoy.json'
import KREVETKI_V_KOKOSOVOM_KARRI from './quick/krevetki-v-kokosovom-karri.json'
import MORSKIE_GREBESHKI_S_LIMONNYM_MASLOM from './quick/morskie-grebeshki-s-limonnym-maslom.json'
import MIDII_V_BELOM_VINE from './quick/midii-v-belom-vine.json'
import TILAPIYA_V_LIMONNOM_SOUSE from './quick/tilapiya-v-limonnom-souse.json'
import KURITSA_S_KESHYU from './quick/kuritsa-s-keshyu.json'
import GOVYADINA_S_BROKKOLI_PO_KITAYSKI from './quick/govyadina-s-brokkoli-po-kitayski.json'
import INDEYKA_S_GRIBAMI_NA_SKOVORODE from './quick/indeyka-s-gribami-na-skovorode.json'
import FAHITAS_S_KURITSEY from './quick/fahitas-s-kuritsey.json'
import KREM_SUP_IZ_ZELENOGO_GOROSHKA_S_MYATOY from './quick/krem-sup-iz-zelenogo-goroshka-s-myatoy.json'
import KUKURUZNYY_KREM_SUP_S_KOKOSOVYM_MOLOKOM from './quick/kukuruznyy-krem-sup-s-kokosovym-molokom.json'
import SUP_S_TORTELLINI_I_SHPINATOM from './quick/sup-s-tortellini-i-shpinatom.json'
import KIMCHI_CHIGE_S_TOFU from './quick/kimchi-chige-s-tofu.json'
import MOLOCHNAYA_LAPSHA from './quick/molochnaya-lapsha.json'
import SHOKOLADNYY_KEKS_V_KRUZHKE from './quick/shokoladnyy-keks-v-kruzhke.json'
import CHIZKEYK_V_STAKANE_S_YAGODAMI from './quick/chizkeyk-v-stakane-s-yagodami.json'

import { withAssetPath } from '@/lib/withAssetPath'

export const QUICK: Recipe[] = [
  STRAPATSADA_S_FETOY,
  ZELENAYA_SHAKSHUKA,
  TAMAGOYAKI,
  KOREYSKIY_PAROVOY_OMLET,
  KITAYSKIY_YAICHNYY_SUP_S_TOMATAMI,
  KITAYSKAYA_YAICHNITSA_S_POMIDORAMI,
  RIS_PO_KANTONSKI_S_VETCHINOY,
  ZHARENYY_RIS_S_KIMCHI,
  BYSTRYE_OGURTSY_S_KOCHUDZHANOM,
  BULGUR_S_TOMATAMI_I_BRYNZOY,
  KUSKUS_S_TUNTSOM_I_OLIVKAMI,
  KUSKUS_S_KURITSEY_I_KURAGOY,
  SALAT_S_KINOA_I_GRANATOM,
  SALAT_S_NUTOM_I_FETOY,
  SALAT_IZ_BELOY_FASOLI_S_REDISOM,
  NAMAZKA_IZ_TUNTSA_I_FASOLI,
  POMIDORY_S_NACHINKOY_IZ_TUNTSA,
  YAYTSA_S_KOPCHENOY_SKUMBRIEY,
  KLUBNYY_SENDVICH,
  SENDVICH_RUBEN,
  SENDVICH_MONTE_KRISTO,
  TUNA_MELT,
  BEYGLY_S_PASTRAMI,
  PANINI_S_INDEYKOY_I_MOTSARELLOY,
  TORTILYA_ROLLY_S_TUNTSOM,
  KESADILYA_S_FASOLYU_I_KUKURUZOY,
  TAKO_S_KREVETKAMI,
  TAKO_S_GOVYAZHIM_FARSHEM,
  PITA_S_FALAFELEM_I_OVOSCHAMI,
  DOMASHNYAYA_SHAURMA_S_KURITSEY,
  GIROS_S_KURITSEY,
  SALAT_FATTUSH,
  SALAT_S_MANGO_I_KURITSEY,
  SALAT_S_PERSIKOM_I_BURRATOY,
  SALAT_S_ARBUZOM_I_FETOY,
  KREVETKI_V_KOKOSOVOM_KARRI,
  MORSKIE_GREBESHKI_S_LIMONNYM_MASLOM,
  MIDII_V_BELOM_VINE,
  TILAPIYA_V_LIMONNOM_SOUSE,
  KURITSA_S_KESHYU,
  GOVYADINA_S_BROKKOLI_PO_KITAYSKI,
  INDEYKA_S_GRIBAMI_NA_SKOVORODE,
  FAHITAS_S_KURITSEY,
  KREM_SUP_IZ_ZELENOGO_GOROSHKA_S_MYATOY,
  KUKURUZNYY_KREM_SUP_S_KOKOSOVYM_MOLOKOM,
  SUP_S_TORTELLINI_I_SHPINATOM,
  KIMCHI_CHIGE_S_TOFU,
  MOLOCHNAYA_LAPSHA,
  SHOKOLADNYY_KEKS_V_KRUZHKE,
  CHIZKEYK_V_STAKANE_S_YAGODAMI,
].map(item => withAssetPath<Recipe>(item))
