/**
 * COMPANY SCENE ANIMATIONS
 *
 * Handles the corporate work phase with company logos,
 * environment transitions, and explosive elements.
 *
 * TIME: 1200ms - 1600ms (company scene phase)
 * ELEMENTS: company logos, corporate environment, desk explosions
 */

export const createCompanyLogoAnimations = () => [];

/**
 * Creates company environment animations
 */
export const createCompanyEnvironmentAnimations = (
  SCENE_TIMING,
  display,
  appearAt
) => {
  const {
    company: [companyStart, companyEnd],
  } = SCENE_TIMING;

  return [
    // Company environment
    ["company", display(companyStart - 50, 50, companyEnd)],
    ["companywalls", display(companyStart + 20, 30, companyEnd - 80, 30)],
    ["companyshadows", display(companyStart + 60, 30, companyEnd - 50, 20)],
    ["companydesk", appearAt(companyStart + 10, 10)],
    ["companyinterior", display(companyStart + 30, 40, companyEnd - 50, 20)],
  ];
};
