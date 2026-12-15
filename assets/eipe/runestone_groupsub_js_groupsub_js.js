"use strict";
(self["webpackChunkWebComponents"] = self["webpackChunkWebComponents"] || []).push([["runestone_groupsub_js_groupsub_js"],{

/***/ 63915
/*!*********************************************!*\
  !*** ./runestone/groupsub/css/groupsub.css ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 24616
/*!*******************************************!*\
  !*** ./runestone/groupsub/js/groupsub.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GroupSub: () => (/* binding */ GroupSub)
/* harmony export */ });
/* harmony import */ var _common_js_runestonebase__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/js/runestonebase */ 78673);
/* harmony import */ var _css_groupsub_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../css/groupsub.css */ 63915);
/*==========================================
=======      Master groupsub.js       ========
============================================
===     This file contains the JS for    ===
===     the Runestone reval component.   ===
============================================
===              Created by              ===
===           Isaiah Mayerchak           ===
===               06/12/15               ===
==========================================*/




// Define Reveal object
class GroupSub extends _common_js_runestonebase__WEBPACK_IMPORTED_MODULE_0__["default"] {
    constructor(opts) {
        super(opts);
        var orig = opts.orig; // entire <div> element that will be replaced by new HTML
        this.origElem = orig;
        this.divid = orig.id;
        this.limit = this.origElem.dataset.size_limit;
        this.isPretext = document.body.classList.contains("pretext");
        // Create submit button
        let butt = document.createElement("button");
        butt.type = "button";
        butt.classList.add("btn", "btn-success");
        butt.innerHTML = "Submit Group";
        butt.onclick = this.submitAll.bind(this);
        var container;
        if (this.isPretext) {
            container = opts.orig.querySelector(".groupsub_button");
        } else {
            container = document.getElementById("groupsub_button");
        }

        container.appendChild(butt);
    }

    async initialize() {
        // get the classlist to populate
        if (eBookConfig.useRunestoneServices) {
            // get classlist from admin/course_students
            let request = new Request("/ns/auth/course_students", {
                method: "GET",
                headers: this.jsonHeaders,
            });
            try {
                let response = await fetch(request);
                if (!response.ok) {
                    throw new Error("Failed to get the list of students");
                }
                if (response.redirected) {
                    alert("You must be logged in to use this feature");
                    return;
                }
                let resp = await response.json();
                this.studentList = resp.detail.students;
            } catch (e) {
                if (this.isTimed) {
                    alert(
                        `Error: Failed to get the list of students. The error was ${e}`,
                    );
                }
                console.log(`Error: ${e}`);
                this.studentList = {
                    failed: "Failed to load students - logout and back in",
                };
            }
        } else {
            this.studentList = {
                s1: "User 1",
                s2: "User 2",
                s3: "User 3",
                s4: "User 4",
                s5: "User 5",
            };
        }
        var select;
        if (this.isPretext) {
            select = this.origElem.querySelector(".assignment_partner_select");
        } else {
            select = document.getElementById("assignment_group");
        }
        this.picker = select;
        for (let [sid, name] of Object.entries(this.studentList)) {
            let opt = document.createElement("option");
            opt.value = sid;
            opt.textContent = name;
            select.appendChild(opt);
        }
        // A native multi-select (select2 used to enhance this; the size
        // limit is enforced in submitAll).
        select.title = `Select up to ${this.limit} team members`;
    }

    async submitAll() {
        // find all components on the page and submit them for all group members

        let group = [];
        for (let student of this.picker.selectedOptions) {
            group.push(student.value);
        }
        // If the leader forgets to add themselves, add them here.
        let username = eBookConfig.username;
        if (username && !group.includes(username)) {
            group.push(username);
        }
        if (group.length > this.limit) {
            alert(
                `You may not have more than ${this.limit} students in a group`,
            );
            return;
        }
        this.logBookEvent({
            event: "group_start",
            act: group.join(","),
            div_id: window.location.pathname,
        });
        var componentList = [];
        if (this.isPretext) {
            let container = this.origElem.closest("section.groupwork");
            for (let id of Object.keys(componentMap)) {
                if (container.querySelector(`#${id}`)) {
                    componentList.push(componentMap[id]);
                }
            }
        } else {
            componentList = window.allComponents;
        }
        for (let student of group) {
            for (let question of componentList) {
                try {
                    console.log(`${student} ${question}`);
                    await question.logCurrentAnswer(student);
                } catch (e) {
                    console.log(`failed to submit ${question} : ${e}`);
                }
            }
        }

        this.logBookEvent({
            event: "group_end",
            act: group.join(","),
            div_id: window.location.pathname,
        });
    }
}

document.addEventListener("runestone:login-complete", async function () {
    let gs = document.querySelectorAll("[data-component=groupsub]");
    if (gs.length > 1) {
        alert("Only one Group Submit is allowed per page");
        return;
    }
    let gsElement = gs[0];
    try {
        var pageReveal = new GroupSub({ orig: gsElement });
        await pageReveal.initialize();
    } catch (err) {
        console.log(`Error rendering GroupSub ${gsElement.id}`);
        console.log(`Details ${err}`);
    }
});


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicnVuZXN0b25lX2dyb3Vwc3ViX2pzX2dyb3Vwc3ViX2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7QUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFMEQ7QUFDN0I7O0FBRTdCO0FBQ08sdUJBQXVCLGdFQUFhO0FBQzNDO0FBQ0E7QUFDQSw4QkFBOEI7QUFDOUI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxVQUFVO0FBQ1Y7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsYUFBYTtBQUNiO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxjQUFjO0FBQ2Q7QUFDQTtBQUNBLG9GQUFvRixFQUFFO0FBQ3RGO0FBQ0E7QUFDQSxzQ0FBc0MsRUFBRTtBQUN4QztBQUNBO0FBQ0E7QUFDQTtBQUNBLFVBQVU7QUFDVjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsVUFBVTtBQUNWO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGdFQUFnRTtBQUNoRTtBQUNBLHVDQUF1QyxZQUFZO0FBQ25EOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDhDQUE4QyxZQUFZO0FBQzFEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsZ0RBQWdELEdBQUc7QUFDbkQ7QUFDQTtBQUNBO0FBQ0EsVUFBVTtBQUNWO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxtQ0FBbUMsU0FBUyxFQUFFLFNBQVM7QUFDdkQ7QUFDQSxrQkFBa0I7QUFDbEIsb0RBQW9ELFVBQVUsSUFBSSxFQUFFO0FBQ3BFO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSx3Q0FBd0MsaUJBQWlCO0FBQ3pEO0FBQ0EsTUFBTTtBQUNOLGdEQUFnRCxhQUFhO0FBQzdELCtCQUErQixJQUFJO0FBQ25DO0FBQ0EsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL1dlYkNvbXBvbmVudHMvLi9ydW5lc3RvbmUvZ3JvdXBzdWIvY3NzL2dyb3Vwc3ViLmNzcyIsIndlYnBhY2s6Ly9XZWJDb21wb25lbnRzLy4vcnVuZXN0b25lL2dyb3Vwc3ViL2pzL2dyb3Vwc3ViLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IHt9OyIsIi8qPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG49PT09PT09ICAgICAgTWFzdGVyIGdyb3Vwc3ViLmpzICAgICAgID09PT09PT09XG49PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuPT09ICAgICBUaGlzIGZpbGUgY29udGFpbnMgdGhlIEpTIGZvciAgICA9PT1cbj09PSAgICAgdGhlIFJ1bmVzdG9uZSByZXZhbCBjb21wb25lbnQuICAgPT09XG49PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuPT09ICAgICAgICAgICAgICBDcmVhdGVkIGJ5ICAgICAgICAgICAgICA9PT1cbj09PSAgICAgICAgICAgSXNhaWFoIE1heWVyY2hhayAgICAgICAgICAgPT09XG49PT0gICAgICAgICAgICAgICAwNi8xMi8xNSAgICAgICAgICAgICAgID09PVxuPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09Ki9cblxuaW1wb3J0IFJ1bmVzdG9uZUJhc2UgZnJvbSBcIi4uLy4uL2NvbW1vbi9qcy9ydW5lc3RvbmViYXNlXCI7XG5pbXBvcnQgXCIuLi9jc3MvZ3JvdXBzdWIuY3NzXCI7XG5cbi8vIERlZmluZSBSZXZlYWwgb2JqZWN0XG5leHBvcnQgY2xhc3MgR3JvdXBTdWIgZXh0ZW5kcyBSdW5lc3RvbmVCYXNlIHtcbiAgICBjb25zdHJ1Y3RvcihvcHRzKSB7XG4gICAgICAgIHN1cGVyKG9wdHMpO1xuICAgICAgICB2YXIgb3JpZyA9IG9wdHMub3JpZzsgLy8gZW50aXJlIDxkaXY+IGVsZW1lbnQgdGhhdCB3aWxsIGJlIHJlcGxhY2VkIGJ5IG5ldyBIVE1MXG4gICAgICAgIHRoaXMub3JpZ0VsZW0gPSBvcmlnO1xuICAgICAgICB0aGlzLmRpdmlkID0gb3JpZy5pZDtcbiAgICAgICAgdGhpcy5saW1pdCA9IHRoaXMub3JpZ0VsZW0uZGF0YXNldC5zaXplX2xpbWl0O1xuICAgICAgICB0aGlzLmlzUHJldGV4dCA9IGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LmNvbnRhaW5zKFwicHJldGV4dFwiKTtcbiAgICAgICAgLy8gQ3JlYXRlIHN1Ym1pdCBidXR0b25cbiAgICAgICAgbGV0IGJ1dHQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYnV0dG9uXCIpO1xuICAgICAgICBidXR0LnR5cGUgPSBcImJ1dHRvblwiO1xuICAgICAgICBidXR0LmNsYXNzTGlzdC5hZGQoXCJidG5cIiwgXCJidG4tc3VjY2Vzc1wiKTtcbiAgICAgICAgYnV0dC5pbm5lckhUTUwgPSBcIlN1Ym1pdCBHcm91cFwiO1xuICAgICAgICBidXR0Lm9uY2xpY2sgPSB0aGlzLnN1Ym1pdEFsbC5iaW5kKHRoaXMpO1xuICAgICAgICB2YXIgY29udGFpbmVyO1xuICAgICAgICBpZiAodGhpcy5pc1ByZXRleHQpIHtcbiAgICAgICAgICAgIGNvbnRhaW5lciA9IG9wdHMub3JpZy5xdWVyeVNlbGVjdG9yKFwiLmdyb3Vwc3ViX2J1dHRvblwiKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGNvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiZ3JvdXBzdWJfYnV0dG9uXCIpO1xuICAgICAgICB9XG5cbiAgICAgICAgY29udGFpbmVyLmFwcGVuZENoaWxkKGJ1dHQpO1xuICAgIH1cblxuICAgIGFzeW5jIGluaXRpYWxpemUoKSB7XG4gICAgICAgIC8vIGdldCB0aGUgY2xhc3NsaXN0IHRvIHBvcHVsYXRlXG4gICAgICAgIGlmIChlQm9va0NvbmZpZy51c2VSdW5lc3RvbmVTZXJ2aWNlcykge1xuICAgICAgICAgICAgLy8gZ2V0IGNsYXNzbGlzdCBmcm9tIGFkbWluL2NvdXJzZV9zdHVkZW50c1xuICAgICAgICAgICAgbGV0IHJlcXVlc3QgPSBuZXcgUmVxdWVzdChcIi9ucy9hdXRoL2NvdXJzZV9zdHVkZW50c1wiLCB7XG4gICAgICAgICAgICAgICAgbWV0aG9kOiBcIkdFVFwiLFxuICAgICAgICAgICAgICAgIGhlYWRlcnM6IHRoaXMuanNvbkhlYWRlcnMsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgbGV0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2gocmVxdWVzdCk7XG4gICAgICAgICAgICAgICAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gZ2V0IHRoZSBsaXN0IG9mIHN0dWRlbnRzXCIpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpZiAocmVzcG9uc2UucmVkaXJlY3RlZCkge1xuICAgICAgICAgICAgICAgICAgICBhbGVydChcIllvdSBtdXN0IGJlIGxvZ2dlZCBpbiB0byB1c2UgdGhpcyBmZWF0dXJlXCIpO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGxldCByZXNwID0gYXdhaXQgcmVzcG9uc2UuanNvbigpO1xuICAgICAgICAgICAgICAgIHRoaXMuc3R1ZGVudExpc3QgPSByZXNwLmRldGFpbC5zdHVkZW50cztcbiAgICAgICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5pc1RpbWVkKSB7XG4gICAgICAgICAgICAgICAgICAgIGFsZXJ0KFxuICAgICAgICAgICAgICAgICAgICAgICAgYEVycm9yOiBGYWlsZWQgdG8gZ2V0IHRoZSBsaXN0IG9mIHN0dWRlbnRzLiBUaGUgZXJyb3Igd2FzICR7ZX1gLFxuICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhgRXJyb3I6ICR7ZX1gKTtcbiAgICAgICAgICAgICAgICB0aGlzLnN0dWRlbnRMaXN0ID0ge1xuICAgICAgICAgICAgICAgICAgICBmYWlsZWQ6IFwiRmFpbGVkIHRvIGxvYWQgc3R1ZGVudHMgLSBsb2dvdXQgYW5kIGJhY2sgaW5cIixcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5zdHVkZW50TGlzdCA9IHtcbiAgICAgICAgICAgICAgICBzMTogXCJVc2VyIDFcIixcbiAgICAgICAgICAgICAgICBzMjogXCJVc2VyIDJcIixcbiAgICAgICAgICAgICAgICBzMzogXCJVc2VyIDNcIixcbiAgICAgICAgICAgICAgICBzNDogXCJVc2VyIDRcIixcbiAgICAgICAgICAgICAgICBzNTogXCJVc2VyIDVcIixcbiAgICAgICAgICAgIH07XG4gICAgICAgIH1cbiAgICAgICAgdmFyIHNlbGVjdDtcbiAgICAgICAgaWYgKHRoaXMuaXNQcmV0ZXh0KSB7XG4gICAgICAgICAgICBzZWxlY3QgPSB0aGlzLm9yaWdFbGVtLnF1ZXJ5U2VsZWN0b3IoXCIuYXNzaWdubWVudF9wYXJ0bmVyX3NlbGVjdFwiKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHNlbGVjdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiYXNzaWdubWVudF9ncm91cFwiKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnBpY2tlciA9IHNlbGVjdDtcbiAgICAgICAgZm9yIChsZXQgW3NpZCwgbmFtZV0gb2YgT2JqZWN0LmVudHJpZXModGhpcy5zdHVkZW50TGlzdCkpIHtcbiAgICAgICAgICAgIGxldCBvcHQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwib3B0aW9uXCIpO1xuICAgICAgICAgICAgb3B0LnZhbHVlID0gc2lkO1xuICAgICAgICAgICAgb3B0LnRleHRDb250ZW50ID0gbmFtZTtcbiAgICAgICAgICAgIHNlbGVjdC5hcHBlbmRDaGlsZChvcHQpO1xuICAgICAgICB9XG4gICAgICAgIC8vIEEgbmF0aXZlIG11bHRpLXNlbGVjdCAoc2VsZWN0MiB1c2VkIHRvIGVuaGFuY2UgdGhpczsgdGhlIHNpemVcbiAgICAgICAgLy8gbGltaXQgaXMgZW5mb3JjZWQgaW4gc3VibWl0QWxsKS5cbiAgICAgICAgc2VsZWN0LnRpdGxlID0gYFNlbGVjdCB1cCB0byAke3RoaXMubGltaXR9IHRlYW0gbWVtYmVyc2A7XG4gICAgfVxuXG4gICAgYXN5bmMgc3VibWl0QWxsKCkge1xuICAgICAgICAvLyBmaW5kIGFsbCBjb21wb25lbnRzIG9uIHRoZSBwYWdlIGFuZCBzdWJtaXQgdGhlbSBmb3IgYWxsIGdyb3VwIG1lbWJlcnNcblxuICAgICAgICBsZXQgZ3JvdXAgPSBbXTtcbiAgICAgICAgZm9yIChsZXQgc3R1ZGVudCBvZiB0aGlzLnBpY2tlci5zZWxlY3RlZE9wdGlvbnMpIHtcbiAgICAgICAgICAgIGdyb3VwLnB1c2goc3R1ZGVudC52YWx1ZSk7XG4gICAgICAgIH1cbiAgICAgICAgLy8gSWYgdGhlIGxlYWRlciBmb3JnZXRzIHRvIGFkZCB0aGVtc2VsdmVzLCBhZGQgdGhlbSBoZXJlLlxuICAgICAgICBsZXQgdXNlcm5hbWUgPSBlQm9va0NvbmZpZy51c2VybmFtZTtcbiAgICAgICAgaWYgKHVzZXJuYW1lICYmICFncm91cC5pbmNsdWRlcyh1c2VybmFtZSkpIHtcbiAgICAgICAgICAgIGdyb3VwLnB1c2godXNlcm5hbWUpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChncm91cC5sZW5ndGggPiB0aGlzLmxpbWl0KSB7XG4gICAgICAgICAgICBhbGVydChcbiAgICAgICAgICAgICAgICBgWW91IG1heSBub3QgaGF2ZSBtb3JlIHRoYW4gJHt0aGlzLmxpbWl0fSBzdHVkZW50cyBpbiBhIGdyb3VwYCxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5sb2dCb29rRXZlbnQoe1xuICAgICAgICAgICAgZXZlbnQ6IFwiZ3JvdXBfc3RhcnRcIixcbiAgICAgICAgICAgIGFjdDogZ3JvdXAuam9pbihcIixcIiksXG4gICAgICAgICAgICBkaXZfaWQ6IHdpbmRvdy5sb2NhdGlvbi5wYXRobmFtZSxcbiAgICAgICAgfSk7XG4gICAgICAgIHZhciBjb21wb25lbnRMaXN0ID0gW107XG4gICAgICAgIGlmICh0aGlzLmlzUHJldGV4dCkge1xuICAgICAgICAgICAgbGV0IGNvbnRhaW5lciA9IHRoaXMub3JpZ0VsZW0uY2xvc2VzdChcInNlY3Rpb24uZ3JvdXB3b3JrXCIpO1xuICAgICAgICAgICAgZm9yIChsZXQgaWQgb2YgT2JqZWN0LmtleXMoY29tcG9uZW50TWFwKSkge1xuICAgICAgICAgICAgICAgIGlmIChjb250YWluZXIucXVlcnlTZWxlY3RvcihgIyR7aWR9YCkpIHtcbiAgICAgICAgICAgICAgICAgICAgY29tcG9uZW50TGlzdC5wdXNoKGNvbXBvbmVudE1hcFtpZF0pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGNvbXBvbmVudExpc3QgPSB3aW5kb3cuYWxsQ29tcG9uZW50cztcbiAgICAgICAgfVxuICAgICAgICBmb3IgKGxldCBzdHVkZW50IG9mIGdyb3VwKSB7XG4gICAgICAgICAgICBmb3IgKGxldCBxdWVzdGlvbiBvZiBjb21wb25lbnRMaXN0KSB7XG4gICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coYCR7c3R1ZGVudH0gJHtxdWVzdGlvbn1gKTtcbiAgICAgICAgICAgICAgICAgICAgYXdhaXQgcXVlc3Rpb24ubG9nQ3VycmVudEFuc3dlcihzdHVkZW50KTtcbiAgICAgICAgICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKGBmYWlsZWQgdG8gc3VibWl0ICR7cXVlc3Rpb259IDogJHtlfWApO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMubG9nQm9va0V2ZW50KHtcbiAgICAgICAgICAgIGV2ZW50OiBcImdyb3VwX2VuZFwiLFxuICAgICAgICAgICAgYWN0OiBncm91cC5qb2luKFwiLFwiKSxcbiAgICAgICAgICAgIGRpdl9pZDogd2luZG93LmxvY2F0aW9uLnBhdGhuYW1lLFxuICAgICAgICB9KTtcbiAgICB9XG59XG5cbmRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJydW5lc3RvbmU6bG9naW4tY29tcGxldGVcIiwgYXN5bmMgZnVuY3Rpb24gKCkge1xuICAgIGxldCBncyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCJbZGF0YS1jb21wb25lbnQ9Z3JvdXBzdWJdXCIpO1xuICAgIGlmIChncy5sZW5ndGggPiAxKSB7XG4gICAgICAgIGFsZXJ0KFwiT25seSBvbmUgR3JvdXAgU3VibWl0IGlzIGFsbG93ZWQgcGVyIHBhZ2VcIik7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgbGV0IGdzRWxlbWVudCA9IGdzWzBdO1xuICAgIHRyeSB7XG4gICAgICAgIHZhciBwYWdlUmV2ZWFsID0gbmV3IEdyb3VwU3ViKHsgb3JpZzogZ3NFbGVtZW50IH0pO1xuICAgICAgICBhd2FpdCBwYWdlUmV2ZWFsLmluaXRpYWxpemUoKTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS5sb2coYEVycm9yIHJlbmRlcmluZyBHcm91cFN1YiAke2dzRWxlbWVudC5pZH1gKTtcbiAgICAgICAgY29uc29sZS5sb2coYERldGFpbHMgJHtlcnJ9YCk7XG4gICAgfVxufSk7XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=