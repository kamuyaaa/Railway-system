# 📘 Evaluation of Models: Independence and Atomicity

In software requirements engineering, models such as use case diagrams, user stories, and context diagrams should be both **independent** and **atomic**.



## 🔍 Evaluation Criteria

### ✅ Independence
Each model provides a different view of the system:
- **Use Case Diagram**: Functional interactions between users and the system
- **Context Diagram**: System boundary and external entities
- **User Stories**: Detailed end-user goals

These models are **independent**, as they don’t duplicate content but instead complement each other, aligning with Hoy & Xu's (2023) insight that:
> _“A major challenge in agile requirements engineering is avoiding redundancy while maintaining traceability across diverse requirement artifacts.”_  
> *(Hoy & Xu, 2023, p. 11)*

---

### ✅ Atomicity
Each requirement or model element is **self-contained**:
- Each use case focuses on a single action
- Each user story describes one complete user goal
- Context diagram elements represent standalone system actors

This atomicity allows the team to **track, modify, or extend individual components** without confusion, supporting scalable system design.

---

## 📚 Reference

Hoy, Z., & Xu, M. (2023). Agile software requirements engineering challenges–solutions: A conceptual framework from systematic literature review. *Information, 14*(6), 322. https://doi.org/10.3390/info14060322
