// Static factory — instance তৈরি করার আগে raw data validate করার উদাহরণ।
const output = document.querySelector("#output");
const lines = [];
const show = (label, value) => lines.push(`${label}: ${value}`);

class Course {
  constructor(name, level) {
    const cleanName = String(name ?? "").trim();
    const cleanLevel = String(level ?? "").trim();
    if (!cleanName || !cleanLevel) {
      throw new TypeError("Course name and level are required.");
    }
    this.name = cleanName;
    this.level = cleanLevel;
  }

  describe() {
    return `${this.name} (${this.level})`;
  }

  // Factory method belongs to the class, not an individual instance.
  static fromJSON(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new TypeError("Course data must be an object.");
    }
    return new Course(data.name, data.level);
  }

  static isCourse(value) {
    return value instanceof Course;
  }
}

const course = Course.fromJSON({
  name: "Object-Oriented JavaScript",
  level: "Intermediate"
});

show("Course", course.describe());
show("Factory returns Course instance", Course.isCourse(course));
output.textContent = lines.join("\\n");
console.log(lines.join("\\n"));
