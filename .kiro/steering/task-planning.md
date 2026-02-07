# Work Decomposition Strategy Guide

This resource outlines methodologies and templates for transforming requirements documents into actionable, interdependent work items within Beads.

---

## Decomposition Methodologies

### Horizontal Layering Strategy

Organize deliverables by architectural tiers, progressing from infrastructure to interface:

```
Infrastructure Tier (P0)
├─ Data persistence schemas
├─ Domain entity definitions
├─ Environment configuration
└─ Development tooling setup

Domain Logic Tier (P0-P1)
├─ Business service implementations
├─ Input/output validation
├─ Rule engine components
└─ Data manipulation utilities

Interface Tier (P1)
├─ HTTP/GraphQL route handlers
├─ Request parsing and response formatting
├─ Identity verification middleware
└─ API contract documentation

Presentation Tier (P1-P2)
├─ Reusable UI elements
├─ Screen templates
├─ Interaction sequences
└─ Visual styling

Quality Assurance (P1-P2)
├─ Component integration verification
├─ Full-stack scenario validation
└─ Load and stress evaluation
```

### Feature-Centric Slicing

For distinct capabilities, create vertical slices spanning all architectural layers:

```
Capability: Account Creation
├─ Persistence: account_holders table definition
├─ Domain: AccountHolder entity with constraints
├─ Logic: Account registration orchestration
├─ Interface: POST /api/accounts/register route
├─ Presentation: Registration form widget
└─ Quality: Registration flow verification suite
```

---

## Work Item Sizing Principles

### Optimal Granularity

**Target Duration:** 2-4 hours of concentrated effort

**Well-Scoped Work Characteristics:**
- Singular, well-defined responsibility
- Achievable within single session
- Produces verifiable deliverable
- Minimizes cognitive load switching

### Decomposition Triggers

Subdivide when work encompasses:
- Multiple persistence entities
- Beyond 3 interface routes
- Intricate algorithms coupled with external dependencies
- Multiple presentation screens
- Cross-stack implementation (backend + frontend)

**Anti-Pattern Example:**
```
❌ "Build entire identity management subsystem"

✅ Improved decomposition:
- Persistence schema for accounts and tokens
- Account entity with credential hashing
- Registration route handler
- Authentication route handler
- Token generation utility
- Protected route middleware
- Registration interface widget
- Authentication interface widget
- Identity flow verification suite
```

### Consolidation Triggers

Merge when individual items require < 30 minutes:
- Straightforward CRUD operations
- Elementary UI widgets
- Simple validation rules

**Example:**
```
✅ "Implement account CRUD routes (GET, POST, PUT, DELETE /api/accounts)"
```

---

## Dependency Modeling

### Technical Dependency Chains

**Persistence → Domain → Interface → Presentation**

```
bd-proj.1: Persistence schema [P0]
├─ bd-proj.2: Account service [P0, requires: bd-proj.1]
│  ├─ bd-proj.3: Account interface routes [P1, requires: bd-proj.2]
│  │  └─ bd-proj.4: Account UI widgets [P1, requires: bd-proj.3]
│  └─ bd-proj.5: Administrative routes [P1, requires: bd-proj.2]
│     └─ bd-proj.6: Administrative UI [P1, requires: bd-proj.5]
```

### Cross-Service Dependencies

Interconnected services with mutual requirements:

```
bd-proj.1: Purchase order service [P0]
bd-proj.2: Transaction processing service [P0]
bd-proj.3: Order-payment coordination [P1, requires: bd-proj.1, bd-proj.2]
```

### Verification Dependencies

Quality assurance follows implementation:

```
bd-proj.1: Capability implementation [P0]
└─ bd-proj.2: Integration verification [P1, requires: bd-proj.1]
```

### Concurrent vs Sequential Execution

**Concurrent execution** (independent capabilities):
```
bd-proj.1: Identity management [P0]
bd-proj.2: Inventory catalog [P0]  ← Parallel development possible
```

**Sequential execution** (technical prerequisite):
```
bd-proj.1: Persistence schema [P0]
bd-proj.2: Interface layer [P1, requires: bd-proj.1]  ← Must wait for completion
```

---

## Criticality Classification

### P0 - Mission Critical

**Defining Traits:**
- Prevents downstream progress
- Foundational infrastructure elements
- Essential for minimum viable product
- Security-sensitive components

**Illustrations:**
- Persistence schemas
- Identity verification subsystem
- Core domain logic
- Essential interface routes
- Critical entity definitions

**Heuristic:** If removal renders system inoperable, classify as P0

### P1 - Core Capabilities

**Defining Traits:**
- Significant functionality
- MVP component but not foundational
- Necessary for user value delivery
- Built upon P0 infrastructure

**Illustrations:**
- Supplementary interface routes
- UI widgets for primary features
- Key service integrations
- Significant validation logic
- Primary user interaction flows

**Heuristic:** If users require this for basic operation, classify as P1

### P2 - Value Additions

**Defining Traits:**
- Desirable enhancements
- Performance improvements
- Advanced capabilities
- Postponable to subsequent iterations

**Illustrations:**
- Performance tuning
- Advanced query capabilities
- Administrative convenience features
- Analytics and insights
- Supplementary UI refinements

**Heuristic:** If deferrable post-launch, classify as P2

---

## Naming Standards

### Structure

`[Module] [Operation] [Specifics]`

**Examples:**
- ✅ "Persistence schema for account_holders table"
- ✅ "Account service with credential hashing"
- ✅ "POST /api/accounts/register route handler"
- ✅ "Registration form widget"

**Anti-Patterns:**
- ❌ "Handle identity" (insufficient detail)
- ❌ "Repair identity defect" (lacks specificity)
- ❌ "Activate platform" (not actionable)

### Verb Consistency

Employ standardized action verbs:
- **Create/Implement:** New deliverables
- **Update/Modify:** Existing component changes
- **Fix:** Defect resolution
- **Refactor:** Code quality improvements
- **Add:** Capability extensions
- **Remove:** Component elimination

---

## Work Item Documentation

### Required Elements

Each work item documentation should encompass:

```markdown
Concise summary of deliverable

**Requirements Reference:** specs/project-name.md#section

**Completion Criteria:**
- [ ] Verifiable condition 1
- [ ] Verifiable condition 2
- [ ] Verifiable condition 3

**Implementation Guidance:**
- Technical approach detail 1
- Security consideration
- Performance consideration

**Verification:**
- Component tests required
- Integration tests needed
- Manual validation steps
```

### Comprehensive Example

```
Title: Persistence schema for account_holders table

Description:
Construct PostgreSQL migration for account_holders table per domain model in requirements.

**Requirements Reference:** specs/identity-system.md#domain-model

**Completion Criteria:**
- [ ] account_holders table with id, email, credential_hash, email_confirmed, created_timestamp
- [ ] Uniqueness constraint on email column
- [ ] Credential hash column sized for bcrypt (60 characters)
- [ ] Migration validated with rollback
- [ ] Schema documented

**Implementation Guidance:**
- Employ UUID for id column
- Email must be normalized (lowercase) and validated
- Adhere to naming pattern: YYYYMMDD_create_account_holders_table.sql
- Consider is_active column for soft deletion

**Security:**
- Never persist plaintext credentials
- Employ bcrypt with minimum 10 salt rounds

**Verification:**
- Migration executes successfully
- Rollback functions correctly
- Constraints enforce properly
- Indexes enhance query performance
```

---

## Hierarchical Identification Scheme

### Epic Organization

```
bd-{capability} (Epic - 4-6 character code)
├─ bd-{capability}.1 (Initial work item)
├─ bd-{capability}.2 (Subsequent work item)
├─ bd-{capability}.3 (Third work item)
│  ├─ bd-{capability}.3.1 (Sub-item)
│  └─ bd-{capability}.3.2 (Sub-item)
```

### Epic Code Generation

**Derived from capability designation:**
- "Identity Management" → `bd-ident`
- "Transaction Processing" → `bd-txn`
- "Inventory Catalog" → `bd-inv`
- "Administrative Console" → `bd-admin`

**Guidelines:**
- Utilize 4-6 characters
- Ensure memorability and meaning
- Leverage requirements abbreviations when available
- Maintain consistency across related capabilities

### Item Numbering

- Begin at .1 for initial epic item
- Increment sequentially (.2, .3, .4...)
- Employ sub-numbers (.1.1, .1.2) for hierarchical breakdown when needed
- Preserve ordering: foundational items receive lower numbers

---

## Recurring Patterns

### Pattern 1: CRUD Capability

```
Epic: bd-{entity}
├─ .1: Persistence schema for {entity}
├─ .2: {Entity} domain model with validation
├─ .3: {Entity} service orchestration
├─ .4: CRUD interface routes for {entity}
├─ .5: {Entity} UI widgets
└─ .6: Integration verification
```

### Pattern 2: Identity Subsystem

```
Epic: bd-ident
├─ .1: Account holders table schema
├─ .2: Credential hashing utility
├─ .3: Registration route handler
├─ .4: Authentication route handler
├─ .5: Token generation service
├─ .6: Protected route middleware
├─ .7: Credential reset workflow
├─ .8: Registration UI
├─ .9: Authentication UI
└─ .10: Identity flow verification
```

### Pattern 3: External Service Integration

```
Epic: bd-{service}
├─ .1: Client SDK configuration
├─ .2: Service authentication
├─ .3: Failure handling and retry logic
├─ .4: Service adapter implementation
├─ .5: Integration verification with mocks
└─ .6: Integration documentation
```

### Pattern 4: Data Transformation

```
Epic: bd-migrate
├─ .1: Transformation script development
├─ .2: Data integrity validation
├─ .3: Rollback procedure
├─ .4: Staging environment validation
└─ .5: Production execution plan
```

---

## Recommended Practices

### 1. Persistence First

Always prioritize persistence/schema work items:
- They establish foundation
- They block all downstream work
- They're simpler to modify early

### 2. Interface Before Presentation

Develop interface routes before UI:
- Presentation depends on interface
- Interface verifiable independently
- Multiple presentations may consume same interface

### 3. Explicit Verification Items

Incorporate quality assurance as discrete work items:
- Enforces testability consideration
- Prevents verification oversight
- Enables coverage tracking

### 4. Documentation Items

For complex subsystems, include documentation work:
- Interface contract documentation
- Architecture diagrams
- User manuals
- Developer onboarding materials

### 5. Regular Dependency Audits

After constructing work item list:
- Validate all dependencies are logical
- Identify parallelization opportunities
- Ensure critical path is evident
- Verify no circular dependencies exist

### 6. Security-Focused Items

Include security-specific work items:
- Input sanitization
- Authentication verification
- Authorization validation
- Security audit
- Penetration testing (when applicable)

### 7. Performance Items

For performance-sensitive subsystems:
- Load verification
- Optimization opportunities
- Caching strategies
- Query optimization

---

## Work Item Validation Checklist

Before finalizing work item inventory, confirm:

- [ ] Each item has precise, specific title
- [ ] Each item has completion criteria
- [ ] Dependencies are correctly defined
- [ ] Criticality is appropriately assigned
- [ ] Item sizes are reasonable (2-4 hours)
- [ ] No circular dependencies exist
- [ ] Critical path is identified
- [ ] Verification items are included
- [ ] Security considerations addressed
- [ ] All requirements covered
- [ ] Parallel work opportunities identified
- [ ] Items reference requirements sections

---

## Adaptation Based on Input

Be prepared to adjust work decomposition based on:

### Developer Input
- "This item is oversized" → Subdivide
- "These can be consolidated" → Merge
- "Dependency is illogical" → Review and adjust

### Requirements Modifications
- New requirements → Add items
- Removed capabilities → Delete items
- Shifted priorities → Adjust criticality

### Technical Discoveries
- New dependencies identified → Update dependencies
- Complexity underestimated → Subdivide items
- Shared components identified → Create common items

---

## Practical Examples

### Example 1: E-commerce Inventory Catalog

```
Epic: bd-inv - Inventory Catalog Subsystem

Infrastructure:
├─ bd-inv.1 [P0]: Products table schema
├─ bd-inv.2 [P0]: Categories table schema
└─ bd-inv.3 [P0]: Product-Category association

Domain Services:
├─ bd-inv.4 [P0]: Product entity with validation [requires: .1]
├─ bd-inv.5 [P0]: Category entity [requires: .2]
└─ bd-inv.6 [P1]: Product search service [requires: .4]

Interface Layer:
├─ bd-inv.7 [P1]: Product CRUD routes [requires: .4]
├─ bd-inv.8 [P1]: Category CRUD routes [requires: .5]
└─ bd-inv.9 [P1]: Product search route [requires: .6]

Presentation Layer:
├─ bd-inv.10 [P1]: Product listing widget [requires: .7]
├─ bd-inv.11 [P1]: Product detail widget [requires: .7]
└─ bd-inv.12 [P2]: Product search interface [requires: .9]

Verification:
└─ bd-inv.13 [P1]: Catalog integration verification [requires: .7, .8]
```

### Example 2: Alert Distribution Subsystem

```
Epic: bd-alert - Alert Distribution Subsystem

Infrastructure:
└─ bd-alert.1 [P0]: Alerts table schema

Email Provider Integration:
├─ bd-alert.2 [P0]: Email service integration [requires: .1]
└─ bd-alert.3 [P1]: Email templates [requires: .2]

Core Functionality:
├─ bd-alert.4 [P0]: Alert service [requires: .1]
└─ bd-alert.5 [P1]: Alert preferences [requires: .4]

Interface & Presentation:
├─ bd-alert.6 [P1]: Alert interface routes [requires: .4, .5]
└─ bd-alert.7 [P2]: Alert center UI [requires: .6]

Verification:
└─ bd-alert.8 [P1]: Alert integration verification [requires: .2, .4]
```

---

## Summary

**Core Principles:**
1. Infrastructure precedes capabilities
2. Backend precedes frontend
3. Implementation precedes verification
4. Explicit dependencies
5. Appropriate criticality
6. Reasonable item sizes
7. Verifiable deliverables

**Remember:** The objective is constructing a work inventory that:
- Is actionable and unambiguous
- Illustrates progression from start to completion
- Facilitates parallel execution where feasible
- Makes dependencies transparent
- Enables effective progress monitoring
