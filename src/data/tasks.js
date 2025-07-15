const tasks = {
  "work": [
    {
      "id": 1,
      "title": "Home",
      "image": require('../../assets/task/work.png'),
      "imageOff": require('../../assets/task/workOff.png'),
      "task": [
        { "id": 1, "text": "Complete one work task from your to-do list" },
        { "id": 2, "text": "Write down 3 work achievements from today" },
        { "id": 3, "text": "Take a 5-minute break to clear your mind" },
        { "id": 4, "text": "Set one work goal for the week" },
        { "id": 5, "text": "Organize your workspace for 10 minutes" }
      ]
    }
  ],
  "health": [
    {
      "id": 2,
      "title": "Health",
      "image": require('../../assets/task/health.png'),
      "imageOff": require('../../assets/task/healthOff.png'),
      "task": [
        { "id": 1, "text": "Do 10 squats" },
        { "id": 2, "text": "Go for a 15-minute walk" },
        { "id": 3, "text": "Drink a glass of water" },
        { "id": 4, "text": "Stretch your back and neck" },
        { "id": 5, "text": "Eat one fruit or vegetable" }
      ]
    }
  ],
  "home": [
    {
      "id": 3,
      "title": "Home",
      "image": require('../../assets/task/home.png'),
      "imageOff": require('../../assets/task/homeOff.png'),
      "task": [
        { "id": 1, "text": "Tidy up your desk or table" },
        { "id": 2, "text": "Take out the trash" },
        { "id": 3, "text": "Wipe down kitchen surfaces" },
        { "id": 4, "text": "Organize one drawer" },
        { "id": 5, "text": "Water the plants" }
      ]
    }
  ],
  "study": [
    {
      "id": 4,
      "title": "Study",
      "image": require('../../assets/task/study.png'),
      "imageOff": require('../../assets/task/studyOff.png'),
      "task": [
        { "id": 1, "text": "Read 1 page of a book" },
        { "id": 2, "text": "Watch a short educational video" },
        { "id": 3, "text": "Review your notes for 5 minutes" },
        { "id": 4, "text": "Learn 3 new words" },
        { "id": 5, "text": "Summarize what you learned today" }
      ]
    }
  ]
};

export default tasks;