# Smart Habit & Analytics Tracker

*   **Name:** Omar Soliman
*   **GitHub Username:** OmarSoliman07
*   **edX Username:** omarsoliman_07

### Project Video Demo
[https://youtu.be/eJbKoM3-biI]

---

## Distinctiveness and Complexity

### Distinctiveness
This project, **Smart Habit & Analytics Tracker**, is a specialized productivity and personal metrics web application. It is completely distinct from all other projects in the CS50W curriculum:
* It is **not a social network** (unlike Project 4 Network), as there are no user follows, global feeds, or public posts. It is entirely focused on personal data and private user analytics.
* It is **not an e-commerce platform** (unlike Project 2 Commerce), as it does not involve product listings, auctions, shopping carts, bids, or payment processing.
* It is **not an email client** (unlike Project 3 Mail), as it does not handle messaging, inbox/sent/archive states, or communication protocols.

The nature of this application is purely utility-based, transforming daily habits into visual, trackable data. No other course project provides features related to date-based logging, streak calculations, or mathematical metric compilation.

### Complexity
The complexity of this application is demonstrated through both back-end architectural design and advanced front-end manual implementation:
1. **Single Page Application (SPA) Architecture:** Built entirely as a modern SPA using **Vanilla JavaScript** without heavy frameworks like React. The front-end dynamically alters the DOM, handles user authentication states, fetches JSON data asynchronously from Django endpoints, and catches network exceptions manually.
2. **Dynamic Habit Types and State Management:** The application supports three distinct tracking metrics (Boolean checkmarks, cumulative quantities, and durations). The front-end dynamically alters card components and progress indicators (`Today: X / Y`) by responding instantly to user actions without page reloads.
3. **Advanced Session State & Persistency:** To ensure structural integrity, the application dynamically inspects the server's session state on initial page load. It utilizes temporary templates attributes to determine whether to render the secure workspace or fallback to the registration forms, avoiding standard layout flashes.
4. **Complex Back-end Logic (Streak Algorithm):** The Django models do not just store data; they contain custom Python logic. The `get_current_streak` method inside the `Habit` model evaluates complex time-deltas. It cross-references consecutive days, handles edge cases (such as when a user logs data today vs. yesterday), and auto-terminates broken chains dynamically before returning payloads to the API client.
5. **Data Concurrency & Constraints:** The database utilizes strict `unique_together` constraints on the `DailyLog` model. This prevents multiple concurrent form submissions from corrupting day-to-day timeline values, processing multi-type tracking data (boolean flags vs cumulative floating integers).

---

## What’s Contained in Each File Created

*   **`final_project/settings.py`**: Modified to register the custom app `tracker` and override the default authentication model with `AUTH_USER_MODEL = 'tracker.User'`.
*   **`final_project/urls.py`**: Configured to route the root domain to our application’s primary URL configurations via `django.urls.include`.
*   **`tracker/models.py`**: Defines the custom `User` model, the `Habit` model (storing targets, types, and containing the streak evaluation logic), and the `DailyLog` model for daily time-stamps.
*   **`tracker/views.py`**: Houses the system controllers. It renders the primary SPA view and defines all JSON-based REST APIs (`login_view`, `register_view`, `logout_view`, `habits_api`, `habit_delete_api`, and `log_progress_api`).
*   **`tracker/urls.py`**: Maps specific application endpoints (like `/api/habits`, `/api/habits/<id>/delete`, and `/api/habits/<id>/log`) to their respective back-end view functions.
*   **`tracker/templates/tracker/index.html`**: The single HTML layout used by the application. Divided into modular `<section>` elements that are managed dynamically by JavaScript. It is fully mobile-responsive through Bootstrap 5 grids.
*   **`tracker/static/tracker/app.js`**: The functional heart of the front-end. Manages DOM manipulation, navigation views, CSRF cookie token parsing, asynchronous `fetch` requests, dynamic progress increments, deletion events, and state updates upon interaction.
*   **`tracker/static/tracker/styles.css`**: Provides custom visual fine-tuning for card badges, alignment, and dashboard spacing.
*   **`requirements.txt`**: Declares necessary environment packages required to launch and host the server environment seamlessly.

---

## How to Run the Application

1. Clone the repository or navigate to the project directory:
   ```bash
   cd capstone