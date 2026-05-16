# Smart Habit & Analytics Tracker

* **Name:** Omar Soliman
* **GitHub Username:** OmarSoliman07
* **edX Username:** omarsoliman_07

### Project Video Demo
[https://youtu.be/eJbKoM3-biI]

---

## Distinctiveness and Complexity

### Distinctiveness
The **Smart Habit & Analytics Tracker** is a highly specialized web utility engineered to optimize personal productivity, time management, and metrics analysis. When evaluating the structural and conceptual framework of this web application against the core curriculum assignments of CS50W, its absolute distinctiveness becomes thoroughly apparent. 

First, this application is fundamentally **not a social network**, completely distancing itself from the structural blueprint of Project 4 (Network). It does not contain features associated with global public feeds, user-to-user following systems, profile cross-visitation, or social interaction hooks like likes and comments. Instead, it serves as an entirely private, sandboxed, and secure user repository dedicated exclusively to individual user tracking, logging analytics, and private metrics evaluation.

Second, the system is fundamentally **not an e-commerce platform**, ensuring zero overlap with Project 2 (Commerce). There are no operational pipelines built for item creation listings, real-time bidding modules, auction timing tracking, watchlists, shopping cart matrices, checkout structures, or electronic payment gateway mimics. The objects manipulated within the database are strictly non-commercial data points.

Third, the application maintains zero architectural similarity to an **email client**, separating itself from Project 3 (Mail). It does not rely on single-page structural components meant for message dispatching, inbox routing states, sent archives, or internal read/unread message flag tracking.

The absolute novelty of the Smart Habit & Analytics Tracker lies in its math-based time-stamp validation mechanics and temporal progress analysis. No other project in the CS50W course introduces the technical paradigms of tracking numerical intervals over dynamic daily dates, computing multi-type tracking data arrays, or compiling custom mathematical streak calculations. It addresses an entirely distinct target user experience focused on historical data tracking and individual lifestyle logging.

### Complexity
The engineering complexity of this web application spans both its rigorous Python back-end design and its responsive front-end asynchronous manual execution.

#### 1. Single Page Application (SPA) Architectural Patterns
The client-side interface was built entirely utilizing modern Single Page Application guidelines using **Vanilla JavaScript** (native EcmaScript), deliberately avoiding declarative rendering engines or components frameworks like React or Vue. Developing an SPA from scratch using vanilla methodologies requires extensive manual state manipulation. 

The script is solely responsible for catching user navigation events, manually swapping document fragments in the DOM, intercepting submission parameters, and orchestrating network interactions via the browser’s Fetch API. It implements rigorous client-side validation and processes structural layout changes dynamically based on direct API payload returns, completely bypassing full-page web reloads.

#### 2. Dynamic Habit Typologies and Stateful UI Rendering
Unlike standard entry-level databases that process singular field types, this application processes three distinct logging categories dynamically:
* **Boolean Checkmarks:** Operates on binary logic arrays (Yes/No status states).
* **Numeric Quantities:** Monitors mathematical physical constants (e.g., fluid volume metric additions).
* **Duration Timers:** Captures chronological values (e.g., explicit time logging intervals).

The Vanilla JavaScript engine explicitly executes conditional UI generation based on the `habit_type` string property extracted from the serialized backend database array. It reads the model metadata and injects entirely unique operational interfaces per habit card. Numeric and duration categories render responsive math monitors (`Today: X / Y units`), feeding continuous increments natively via event delegations, while binary inputs morph seamlessly into descriptive operational status states (`Done ✅` vs `Not Done Yet ❌`).

#### 3. Algorithmic Streak Computations (The Core Backend Engine)
The complexity on the Django back-end extends significantly beyond basic Object-Relational Mapping (ORM) CRUD operations. The system embeds an analytical time-delta processing engine directly inside the `Habit` database model through the `get_current_streak` function. 

This algorithm evaluates chronological historical entries from the related `DailyLog` sets. It uses Python’s native `datetime` module to cross-reference logs against timezone-aware parameters, computing active user behavior metrics. The logic explicitly handles multi-layered logical edge cases: it identifies if a user successfully met their variable daily target threshold either today or yesterday, continuously steps backward day-by-day to measure chronological continuity, and instantly self-terminates the loop tracking sequence the exact moment a temporal gap is discovered. This execution guarantees data integrity, returning real-time analytics to client endpoints.

#### 4. Concurrency Management and Database Guardrails
To prevent data race conditions and client-side logging collisions, the application deploys strict database-level guardrails. The `DailyLog` model enforces a structural `unique_together` constraint combining the parent `habit` foreign key with the specific calendar `date` field. 

When a user repeatedly triggers asynchronous network progress interactions in rapid succession on the client interface, Django manages these operations efficiently using structured server responses. It automatically detects overlapping data points via a `get_or_create` view handler. If a log entry for that unique calendar date already exists, the backend updates the entry by adding to the existing progress value instead of creating duplicate records. It then serializes the updated information back to the single-page front-end interface in real time.

Additionally, a comprehensive `DELETE` endpoint is provided, allowing users to remove habits and all associated logging history instantly, utilizing foreign key cascades to clean up database tables smoothly.

---

## What’s Contained in Each File Created

* **`final_project/settings.py`**: Updated to register the custom `tracker` core application inside the global `INSTALLED_APPS` matrix. It overrides Django's internal authentication protocols by assigning the newly declared entity as the primary user structure via `AUTH_USER_MODEL = 'tracker.User'`.
* **`final_project/urls.py`**: Configured to route initial root web traffic configurations directly into the underlying sub-app routing files using Django's structural `include` module.
* **`tracker/models.py`**: Contains the core relational architecture of the system. It declares three key classes: the custom `User` object, the `Habit` configuration model (storing target values, metadata flags, and executing the custom Python streak algorithm), and the `DailyLog` model which stores daily progress metrics under strict constraint parameters.
* **`tracker/views.py`**: Operates as the central controller hub of the application. It manages standard HTML page assembly for the primary index SPA layout while exposing multiple JSON-based REST API channels (`register_view`, `login_view`, `logout_view`, `habits_api`, `habit_delete_api`, and `log_progress_api`).
* **`tracker/urls.py`**: Configures all endpoint routing definitions for the API architecture, directing traffic pathways like `/api/habits`, `/api/habits/<id>/delete`, and `/api/habits/<id>/log` to their respective controller views.
* **`tracker/templates/tracker/index.html`**: The sole structural template view used by the frontend interface. It splits the document layout into clean, isolated container segments managed entirely by client-side scripts. It integrates Bootstrap 5 grids to provide fluid mobile responsiveness across all viewport sizes.
* **`tracker/static/tracker/app.js`**: Houses the entire functional logic of the front-end interface. It orchestrates SPA navigation routines, extracts and appends CSRF security tokens from local storage cookies, handles asynchronous user session evaluations on startup, executes dynamic DOM updates, and manages event listeners for real-time progress tracking and item deletions.
* **`tracker/static/tracker/styles.css`**: Implements custom visual modifications, fine-tuning card layouts, handling badge highlights, and ensuring responsive typography spacing across devices.
* **`requirements.txt`**: Specifially lists the explicit external libraries, frameworks, and python application dependencies required to host, compile, and maintain the server environment flawlessly across varying infrastructures.

---

## How to Run the Application

Follow these steps to configure and launch the web server environment locally:

1. Clone or download the source code structure into your local machine and access the main root folder directory:
   ```bash
   cd capstone