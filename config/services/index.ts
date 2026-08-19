import type { Service } from "./types";
import { vacuflushToiletService } from "./vacuflush-toilet-service";
import { maceratorToiletService } from "./macerator-toilet-service";
import { marineElectrical } from "./marine-electrical";
import { engineDiagnostics } from "./engine-diagnostics";
import { generators } from "./generators";
import { anchorWindlass } from "./anchor-windlass";
import { sailboatMaintenance } from "./sailboat-maintenance";
import { marineUpholstery } from "./marine-upholstery";

export type {
  Paragraph,
  Service,
  ServiceFaq,
  ServiceSection,
} from "./types";

/**
 * Order is the approved service order in Section 3. It drives the home page
 * card order and the sitemap, so do not reorder without an amendment.
 *
 * All eight services now carry owner-drafted page content, so all eight
 * pages publish and all eight cards link. The thin content rule still
 * governs: a service may not be added here without full content, which the
 * Service type enforces by making every content field required.
 */
export const SERVICES: Service[] = [
  vacuflushToiletService,
  maceratorToiletService,
  marineElectrical,
  engineDiagnostics,
  generators,
  anchorWindlass,
  sailboatMaintenance,
  marineUpholstery,
];

export function findService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
