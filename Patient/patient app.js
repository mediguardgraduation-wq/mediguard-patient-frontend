
document.addEventListener("DOMContentLoaded", function () {

    const sidebar = document.querySelector(".sidebar");
    const menuToggle = document.querySelector(".menu-toggle");

    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });

        document.addEventListener("click", function (event) {
            if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
                sidebar.classList.remove("open");
            }
        });
    }

    document.querySelectorAll(".confirm-dose").forEach(button => {
        button.addEventListener("click", function () {
            const row = this.closest(".dose-row, .schedule-row");

            if (!row) return;

            this.textContent = "Confirmed";
            this.classList.remove("btn-dark");
            this.classList.add("status", "success");
            this.disabled = true;

            const label = row.querySelector(".dose-label");

            if (label) {
                label.textContent = "Confirmed";
                label.className = "status success dose-label";
            }

            updateDoseCount();
        });
    });

    function updateDoseCount() {
        const rows = document.querySelectorAll(".schedule-row");
        const confirmed = document.querySelectorAll(".schedule-row .status.success").length;
        const taken = document.getElementById("takenCount");
        const unconfirmed = document.getElementById("unconfirmedCount");

        if (taken) taken.textContent = confirmed;
        if (unconfirmed) unconfirmed.textContent = rows.length - confirmed;
    }

    const modal = document.getElementById("medicationModal");
    const openButtons = document.querySelectorAll(".open-medication-form");
    const closeButtons = document.querySelectorAll(".modal-close, .modal-cancel");
    const medicationForm = document.getElementById("medicationForm");

    openButtons.forEach(button => {
        button.addEventListener("click", function () {
            if (modal) modal.classList.add("show");
        });
    });

    closeButtons.forEach(button => {
        button.addEventListener("click", function () {
            if (modal) modal.classList.remove("show");
        });
    });

    if (modal) {
        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                modal.classList.remove("show");
            }
        });
    }

    if (medicationForm) {
        medicationForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const data = new FormData(this);
            const name = data.get("name");
            const dose = data.get("dose");
            const time = data.get("time");
            const list = document.getElementById("medicationList");

            if (list) {
                const item = document.createElement("div");
                item.className = "medication-row";
                item.dataset.name = name;

                const icon = document.createElement("span");
                icon.className = "round-icon mint";
                icon.innerHTML = '<i class="bi bi-capsule"></i>';

                const details = document.createElement("div");
                details.className = "grow";

                const title = document.createElement("strong");
                title.textContent = name;

                const description = document.createElement("p");
                description.textContent = dose + " · " + time;

                details.append(title, description);

                const status = document.createElement("span");
                status.className = "status warning";
                status.textContent = "Review pending";

                const view = document.createElement("button");
                view.className = "btn-outline view-med";
                view.textContent = "View details";

                item.append(icon, details, status, view);
                list.appendChild(item);

                const count = document.getElementById("activeCount");
                if (count) {
                    count.textContent = list.querySelectorAll(".medication-row").length;
                }
            }

            this.reset();
            modal.classList.remove("show");
        });
    }

    const search = document.getElementById("medSearch");

    if (search) {
        search.addEventListener("input", function () {
            const value = this.value.toLowerCase();

            document.querySelectorAll(".medication-row").forEach(item => {
                item.style.display = item.dataset.name.toLowerCase().includes(value) ? "flex" : "none";
            });
        });
    }

    document.querySelectorAll(".mark-all").forEach(button => {
        button.addEventListener("click", function () {
            document.querySelectorAll(".notification-item").forEach(item => {
                item.classList.remove("unread");
                const dot = item.querySelector(".unread-dot");
                if (dot) dot.remove();
            });

            document.querySelectorAll(".badge").forEach(badge => {
                badge.style.display = "none";
            });
        });
    });

    const historyButton = document.querySelector(".show-history");

    if (historyButton) {
        historyButton.addEventListener("click", function () {
            const history = document.getElementById("historyPanel");

            if (history) {
                history.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    }

    const exportButton = document.querySelector(".export-history");

    if (exportButton) {
        exportButton.addEventListener("click", function () {
            const rows = document.querySelectorAll(".history-row");
            const content = ["Date,Medication,Status"];

            rows.forEach(row => {
                const values = [
                    row.querySelector(".grow strong")?.textContent || "",
                    row.querySelector(".grow p")?.textContent || "",
                    row.querySelector(".status")?.textContent || ""
                ];

                content.push(values.map(value => '"' + value.replace(/"/g, '""') + '"').join(","));
            });

            const blob = new Blob([content.join("\n")], {
                type: "text/csv;charset=utf-8;"
            });

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "dose-history.csv";
            link.click();
            URL.revokeObjectURL(url);
        });
    }

    document.querySelectorAll(".edit-profile").forEach(button => {
        button.addEventListener("click", function () {
            alert("Profile editing will be connected to the patient database.");
        });
    });

    document.querySelectorAll(".signout").forEach(link => {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            alert("Sign out will be connected to the authentication system.");
        });
    });

    updateDoseCount();

});
