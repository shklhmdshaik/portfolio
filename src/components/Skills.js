import React, { useState, useMemo } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { SKILLS_DATA, UI_LABELS } from "../constants/portfolioData";
import SectionHeader from "./common/SectionHeader";
import SectionWrapper from "./common/SectionWrapper";
import Icon from "./common/Icon";

function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredCategories = useMemo(() => {
    if (selectedCategory === "all") {
      return SKILLS_DATA.categories;
    }
    return SKILLS_DATA.categories.filter((cat) => cat.id === selectedCategory);
  }, [selectedCategory]);

  return (
    <SectionWrapper id={SKILLS_DATA.sectionId}>
      <Container>
        <SectionHeader
          badge={SKILLS_DATA.badge}
          title={SKILLS_DATA.title}
          subtitle={SKILLS_DATA.subtitle}
        />
        <p className="project-description mb-4">
          {UI_LABELS.skills.coreStackNote}
        </p>

        <div
          className="d-flex flex-wrap gap-2 mb-4"
          role="tablist"
          aria-label="Skill category filters"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`filter-tab-btn ${
              selectedCategory === "all" ? "active" : ""
            }`}
          >
            {UI_LABELS.skills.allCategory}
          </button>
          {SKILLS_DATA.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`filter-tab-btn ${
                selectedCategory === cat.id ? "active" : ""
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <Row className="g-4">
          {filteredCategories.map((category) => (
            <Col
              xs={12}
              md={filteredCategories.length === 1 ? 12 : 6}
              key={category.id}
            >
              <div className="surface-card surface-card-interactive h-100 p-4">
                <div className="d-flex align-items-center gap-3 mb-4">
                  <div className="skill-category-icon">
                    <Icon name={category.icon} size={20} />
                  </div>
                  <h3 className="skill-category-title mb-0">
                    {category.title}
                  </h3>
                </div>

                <div className="d-flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const skillName =
                      typeof skill === "string" ? skill : skill.name;
                    const proficiency =
                      typeof skill === "object" ? skill.proficiency : null;
                    return (
                      <span key={skillName} className="skill-chip">
                        <span className="skill-chip-name">{skillName}</span>
                        {proficiency && (
                          <span className="skill-chip-level">
                            {proficiency}
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </SectionWrapper>
  );
}

export default Skills;
