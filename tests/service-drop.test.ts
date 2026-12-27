import { describe, expect, it } from "vitest";
import { serviceDropOptions, serviceDropTypes } from "@/data/service-drop";
import { projectTypes } from "@/lib/contact-schema";

describe("service drop options", () => {
  it("has four options with website selected by default first", () => {
    expect(serviceDropOptions).toHaveLength(4);
    expect(serviceDropOptions[0].id).toBe("website");
    expect(serviceDropOptions[0].href).toBe("/contact?type=website");
  });

  it("maps every option to a valid project type and matching query link", () => {
    for (const option of serviceDropOptions) {
      expect(projectTypes).toContain(option.projectType);
      expect(serviceDropTypes[option.id]).toBe(option.projectType);
      expect(option.href).toBe(`/contact?type=${option.id}`);
      expect(option.includes).toHaveLength(3);
      expect(option.ctaLabel).toBeTruthy();
    }
  });
});
