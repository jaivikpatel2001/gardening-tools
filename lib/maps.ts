import { site } from "@/config/site";

const { street, area, locality, region } = site.contact.address;

/**
 * The office as a search, not a pin: no place ID has been supplied, so the map
 * is asked for the written address. Already URL-encoded.
 */
export const officeMapQuery = encodeURIComponent(`${site.legalName}, ${street}, ${area}, ${locality}, ${region}`);

export const officeMapHref = `https://www.google.com/maps/search/?api=1&query=${officeMapQuery}`;
