export default {
  "images-vs-containers": {
    q: ["What is a container?", "Container কী?"],
    a: [["A running copy of an image", "Image-এর চলমান একটি কপি"], ["A file that builds an image", "যে ফাইল থেকে Image তৈরি হয়"], ["A small computer that you rent", "ভাড়া নেওয়া ছোট একটি কম্পিউটার"]],
    why: ["An image is like a recipe, and a container is like a dish made from it.", "Image যেন রেসিপি, আর Container সেই রেসিপিতে তৈরি খাবার।"],
  },
  "dockerfile-anatomy": {
    q: ["When does `RUN` happen?", "`RUN` কখন কাজ করে?"],
    a: [["While the image is built", "Image তৈরির সময়"], ["Each time a container starts", "প্রতিবার Container চালু হলে"], ["When you push to GitHub", "GitHub-এ পাঠানোর সময়"]],
    why: ["`CMD` is the one that runs when a container starts.", "Container চালু হলে কাজ করে `CMD`।"],
  },
  dockerignore: {
    q: ["One step copies `.env` into the image and a later one deletes it. Is it safe?", "এক ধাপে `.env` Image-এ কপি হলো, পরের ধাপে মুছে গেল। এটি কি নিরাপদ?"],
    a: [["No, it is still in the earlier layer", "না, আগের Layer-এ থেকে যায়"], ["Yes, it is gone", "হ্যাঁ, মুছে গেছে"], ["Yes, if the image is small", "হ্যাঁ, Image ছোট হলে"]],
    why: ["Put `.env` in `.dockerignore`, so that it is never copied.", "`.env`-কে `.dockerignore`-এ লিখুন, যাতে কখনো কপিই না হয়।"],
  },
  "port-mapping": {
    q: ['What does `"8080:4000"` mean?', '`"8080:4000"` মানে কী?'],
    a: [["Port 8080 on your computer leads to 4000 in the container", "আপনার কম্পিউটারের 8080 যায় Container-এর 4000-এ"], ["Port 4000 on your computer leads to 8080 in the container", "আপনার কম্পিউটারের 4000 যায় Container-এর 8080-এ"], ["The container uses both ports", "Container দুটি Port-ই ব্যবহার করে"]],
    why: ["The left number is yours, and the right one belongs to the container.", "বাঁয়ের সংখ্যা আপনার, ডানেরটি Container-এর।"],
  },
  "environment-variables": {
    q: ["What does `${API_PORT:-8080}` do in a Compose file?", "Compose ফাইলে `${API_PORT:-8080}` কী করে?"],
    a: [["Uses 8080 if `API_PORT` has no value", "`API_PORT`-এর মান না থাকলে 8080 নেয়"], ["Subtracts 8080", "8080 বিয়োগ করে"], ["Stops if `API_PORT` has no value", "`API_PORT`-এর মান না থাকলে থেমে যায়"]],
    why: ["The form with `:?` is the one that stops with a message.", "মান না থাকলে বার্তা দিয়ে থামে `:?` দেওয়া রূপটি।"],
  },
  logs: {
    q: ["Where should a program in a container write its messages?", "Container-এর প্রোগ্রাম তার বার্তা কোথায় লিখবে?"],
    a: [["To the console", "Console-এ"], ["To a file in the container", "Container-এর একটি ফাইলে"], ["To an email", "ইমেইলে"]],
    why: ["Docker collects what the program prints, and `docker compose logs` shows it.", "প্রোগ্রাম যা ছাপায় Docker তা জমা করে, আর `docker compose logs` তা দেখায়।"],
  },
  "layer-caching": {
    q: ["What do you copy first, so that builds stay fast?", "Build দ্রুত রাখতে আগে কোনটি কপি করবেন?"],
    a: [["`package.json` and the lock file", "`package.json` ও Lock ফাইল"], ["All files with `COPY . .`", "`COPY . .` দিয়ে সব ফাইল"], ["The `node_modules` folder", "`node_modules` ফোল্ডার"]],
    why: ["The packages are then installed again only when that list changes.", "তাহলে ওই তালিকা বদলালে তবেই প্যাকেজ আবার ইনস্টল হয়।"],
  },
  "multi-stage-builds": {
    q: ["Why does a Dockerfile have several `FROM` lines?", "একটি Dockerfile-এ কয়েকটি `FROM` থাকে কেন?"],
    a: [["To leave the build tools out of the final image", "Build-এর টুলগুলো শেষ Image থেকে বাদ দিতে"], ["To run several containers", "কয়েকটি Container চালাতে"], ["To support Windows", "Windows-এ চালাতে"]],
    why: ["The last stage takes only the result, so the image is smaller and safer.", "শেষ ধাপ শুধু ফলাফলটি নেয়। তাই Image ছোট ও বেশি নিরাপদ হয়।"],
  },
  volumes: {
    q: ["You delete the database container. What keeps the data?", "ডেটাবেসের Container মুছে ফেললেন। তথ্য কোথায় থেকে যাবে?"],
    a: [["A volume", "Volume-এ"], ["The image", "Image-এ"], ["The container's log", "Container-এর Log-এ"]],
    why: ["A volume lies outside the container, so it survives.", "Volume থাকে Container-এর বাইরে, তাই টিকে যায়।"],
  },
  networks: {
    q: ["From the API's container, how do you reach the service `db`?", "API-এর Container থেকে `db` Service-এ কীভাবে পৌঁছাবেন?"],
    a: ["`db:5432`", "`localhost:5432`", "`127.0.0.1:5432`"],
    why: ["Containers find each other by name. `localhost` is the API's own container.", "Container-রা নাম দিয়ে একে অপরকে খুঁজে পায়। `localhost` মানে API-এর নিজের Container।"],
  },
  "docker-compose": {
    q: ["The API starts before PostgreSQL is ready. What helps?", "PostgreSQL তৈরি হওয়ার আগেই API চালু হচ্ছে। কী করলে কাজ হবে?"],
    a: [["`depends_on` with `condition: service_healthy`", "`condition: service_healthy`-সহ `depends_on`"], ["`depends_on: [db]`", "`depends_on: [db]`"], ["Writing `db` first in the file", "ফাইলে `db` আগে লেখা"]],
    why: ["Without the condition, Compose waits only for the container to start, not for the database.", "শর্ত না দিলে Compose শুধু Container চালু হওয়া পর্যন্ত অপেক্ষা করে, ডেটাবেস তৈরি হওয়া পর্যন্ত নয়।"],
  },
  healthchecks: {
    q: ["A container becomes `unhealthy`. What does plain Docker do?", "একটি Container `unhealthy` হলো। শুধু Docker কী করে?"],
    a: [["It only shows the state", "শুধু অবস্থাটি দেখায়"], ["It restarts the container", "Container আবার চালু করে"], ["It deletes the container", "Container মুছে ফেলে"]],
    why: ["`restart` helps when a program ends. You have to watch the health state yourself.", "প্রোগ্রাম বন্ধ হলে `restart` কাজে লাগে। Health-এর অবস্থা নিজেকেই দেখতে হয়।"],
  },
};
