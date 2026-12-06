import type { Recipe } from './recipes'
import MAYONEZ_DOMASHNIY_NA_PASTERIZOVANNOM_YAYTSE from './sauces/mayonez-domashniy-na-pasterizovannom-yaytse.json'
import AYOLI_S_PECHENYM_CHESNOKOM from './sauces/ayoli-s-pechenym-chesnokom.json'
import SOUS_TARTAR from './sauces/sous-tartar.json'
import REMULAD_S_SELDEREEM from './sauces/remulad-s-seldereem.json'
import SOUS_RANCH from './sauces/sous-ranch.json'
import SOUS_TYSYACHA_OSTROVOV from './sauces/sous-tysyacha-ostrovov.json'
import ZAPRAVKA_TSEZAR_S_ANCHOUSAMI from './sauces/zapravka-tsezar-s-anchousami.json'
import SOUS_IZ_GOLUBOGO_SYRA from './sauces/sous-iz-golubogo-syra.json'
import SOUS_DLYA_BURGERA_S_OGURTSAMI from './sauces/sous-dlya-burgera-s-ogurtsami.json'
import CHESNOCHNYY_SOUS_DLYA_SHAURMY from './sauces/chesnochnyy-sous-dlya-shaurmy.json'
import OSTRYY_MAYONEZ_SO_SHRIRACHEY from './sauces/ostryy-mayonez-so-shrirachey.json'
import SOUS_BESHAMEL from './sauces/sous-beshamel.json'
import SYRNYY_SOUS_MORNE from './sauces/syrnyy-sous-morne.json'
import GRIBNOY_SOUS_SO_SLIVKAMI from './sauces/gribnoy-sous-so-slivkami.json'
import SLIVOCHNO_CHESNOCHNYY_SOUS from './sauces/slivochno-chesnochnyy-sous.json'
import PERECHNYY_SOUS_K_STEYKU from './sauces/perechnyy-sous-k-steyku.json'
import LUKOVAYA_PODLIVA from './sauces/lukovaya-podliva.json'
import SLIVOCHNO_GORCHICHNYY_SOUS from './sauces/slivochno-gorchichnyy-sous.json'
import TOMATNYY_SOUS_DLYA_PITSTSY from './sauces/tomatnyy-sous-dlya-pitstsy.json'
import SOUS_MARINARA from './sauces/sous-marinara.json'
import PESTO_IZ_BAZILIKA from './sauces/pesto-iz-bazilika.json'
import PESTO_ROSSO_S_VYALENYMI_TOMATAMI from './sauces/pesto-rosso-s-vyalenymi-tomatami.json'
import ROMESKO from './sauces/romesko.json'
import CHIMICHURRI from './sauces/chimichurri.json'
import ITALYANSKAYA_SALSA_VERDE from './sauces/italyanskaya-salsa-verde.json'
import SOUS_BRAVAS from './sauces/sous-bravas.json'
import MOHO_ROHO from './sauces/moho-roho.json'
import SYRAYA_ADZHIKA_S_TOMATAMI from './sauces/syraya-adzhika-s-tomatami.json'
import TKEMALI_IZ_SLIV from './sauces/tkemali-iz-sliv.json'
import SATSEBELI_TOMATNYY from './sauces/satsebeli-tomatnyy.json'
import OREHOVYY_SOUS_BAZHE from './sauces/orehovyy-sous-bazhe.json'
import NARSHARAB_IZ_GRANATOVOGO_SOKA from './sauces/narsharab-iz-granatovogo-soka.json'
import BRUSNICHNYY_SOUS_K_MYASU from './sauces/brusnichnyy-sous-k-myasu.json'
import YABLOCHNYY_SOUS_K_SVININE from './sauces/yablochnyy-sous-k-svinine.json'
import MANGOVOE_CHATNI from './sauces/mangovoe-chatni.json'
import TOMATNOE_CHATNI from './sauces/tomatnoe-chatni.json'
import SOUS_TERIYAKI from './sauces/sous-teriyaki.json'
import SLADKIY_SOUS_CHILI from './sauces/sladkiy-sous-chili.json'
import DOMASHNIY_SOUS_HOYSIN from './sauces/domashniy-sous-hoysin.json'
import SOUS_PONZU from './sauces/sous-ponzu.json'
import SOUS_UNAGI from './sauces/sous-unagi.json'
import SOUS_TONKATSU from './sauces/sous-tonkatsu.json'
import ARAHISOVYY_SOUS_SATAY from './sauces/arahisovyy-sous-satay.json'
import LIMONNO_KUNZHUTNYY_SOUS_TAHINI from './sauces/limonno-kunzhutnyy-sous-tahini.json'
import MISO_ZAPRAVKA_S_IMBIREM from './sauces/miso-zapravka-s-imbirem.json'
import KUNZHUTNAYA_ZAPRAVKA_DLYA_SALATA from './sauces/kunzhutnaya-zapravka-dlya-salata.json'
import MEDOVO_GORCHICHNAYA_ZAPRAVKA from './sauces/medovo-gorchichnaya-zapravka.json'
import BALZAMICHESKAYA_ZAPRAVKA from './sauces/balzamicheskaya-zapravka.json'
import SOLENAYA_KARAMEL from './sauces/solenaya-karamel.json'
import SHOKOLADNYY_SOUS_K_DESERTAM from './sauces/shokoladnyy-sous-k-desertam.json'

import { withAssetPath } from '@/lib/withAssetPath'

export const SAUCES: Recipe[] = [
  MAYONEZ_DOMASHNIY_NA_PASTERIZOVANNOM_YAYTSE,
  AYOLI_S_PECHENYM_CHESNOKOM,
  SOUS_TARTAR,
  REMULAD_S_SELDEREEM,
  SOUS_RANCH,
  SOUS_TYSYACHA_OSTROVOV,
  ZAPRAVKA_TSEZAR_S_ANCHOUSAMI,
  SOUS_IZ_GOLUBOGO_SYRA,
  SOUS_DLYA_BURGERA_S_OGURTSAMI,
  CHESNOCHNYY_SOUS_DLYA_SHAURMY,
  OSTRYY_MAYONEZ_SO_SHRIRACHEY,
  SOUS_BESHAMEL,
  SYRNYY_SOUS_MORNE,
  GRIBNOY_SOUS_SO_SLIVKAMI,
  SLIVOCHNO_CHESNOCHNYY_SOUS,
  PERECHNYY_SOUS_K_STEYKU,
  LUKOVAYA_PODLIVA,
  SLIVOCHNO_GORCHICHNYY_SOUS,
  TOMATNYY_SOUS_DLYA_PITSTSY,
  SOUS_MARINARA,
  PESTO_IZ_BAZILIKA,
  PESTO_ROSSO_S_VYALENYMI_TOMATAMI,
  ROMESKO,
  CHIMICHURRI,
  ITALYANSKAYA_SALSA_VERDE,
  SOUS_BRAVAS,
  MOHO_ROHO,
  SYRAYA_ADZHIKA_S_TOMATAMI,
  TKEMALI_IZ_SLIV,
  SATSEBELI_TOMATNYY,
  OREHOVYY_SOUS_BAZHE,
  NARSHARAB_IZ_GRANATOVOGO_SOKA,
  BRUSNICHNYY_SOUS_K_MYASU,
  YABLOCHNYY_SOUS_K_SVININE,
  MANGOVOE_CHATNI,
  TOMATNOE_CHATNI,
  SOUS_TERIYAKI,
  SLADKIY_SOUS_CHILI,
  DOMASHNIY_SOUS_HOYSIN,
  SOUS_PONZU,
  SOUS_UNAGI,
  SOUS_TONKATSU,
  ARAHISOVYY_SOUS_SATAY,
  LIMONNO_KUNZHUTNYY_SOUS_TAHINI,
  MISO_ZAPRAVKA_S_IMBIREM,
  KUNZHUTNAYA_ZAPRAVKA_DLYA_SALATA,
  MEDOVO_GORCHICHNAYA_ZAPRAVKA,
  BALZAMICHESKAYA_ZAPRAVKA,
  SOLENAYA_KARAMEL,
  SHOKOLADNYY_SOUS_K_DESERTAM,
].map(item => withAssetPath<Recipe>(item))
