export default {
  "images-vs-containers": [
    {
      q: ["What is a container?", "Container কী?"],
      a: [["A running copy of an image", "Image-এর চলমান একটি কপি"], ["A file that builds an image", "যে ফাইল থেকে Image তৈরি হয়"], ["A small computer that you rent", "ভাড়া নেওয়া ছোট একটি কম্পিউটার"]],
      why: ["An image is like a recipe, and a container is like a dish made from it.", "Image যেন রেসিপি, আর Container সেই রেসিপিতে তৈরি খাবার।"],
    },
    {
      q: ["You start two containers from `postgres:17-alpine`. How often is the image downloaded?", "`postgres:17-alpine` থেকে দুটি Container চালু করলেন। Image কতবার ডাউনলোড হবে?"],
      a: [["Once, both use the same image", "একবার, দুটিই একই Image ব্যবহার করে"], ["Twice, once for each container", "দুবার, প্রতি Container-এর জন্য একবার"], ["Never, containers need no image", "একবারও না, Container-এর Image লাগে না"]],
      why: ["One image can run as many containers. The two databases still know nothing about each other.", "একই Image থেকে অনেক Container চলতে পারে। তবু ডেটাবেস দুটি একে অপরের কথা জানে না।"],
    },
    {
      q: ["You fix a file inside a running container. What is wrong with that?", "চলমান Container-এর ভেতরে একটি ফাইল ঠিক করে দিলেন। এতে সমস্যা কী?"],
      a: [["The change is lost with the container", "Container-এর সঙ্গে পরিবর্তনও হারিয়ে যায়"], ["The change appears in all containers", "পরিবর্তনটি সব Container-এ চলে যায়"], ["The change breaks the image for good", "পরিবর্তনে Image চিরতরে নষ্ট হয়ে যায়"]],
      why: ["Change the `Dockerfile` or your code, and build a new image. Then everybody gets it.", "`Dockerfile` বা নিজের কোড বদলে নতুন Image তৈরি করুন। তাহলে সবাই তা পাবেন।"],
    },
  ],
  "dockerfile-anatomy": [
    {
      q: ["When does `RUN` happen?", "`RUN` কখন কাজ করে?"],
      a: [["While the image is built", "Image তৈরির সময়"], ["Each time a container starts", "প্রতিবার Container চালু হলে"], ["When you push to GitHub", "GitHub-এ পাঠানোর সময়"]],
      why: ["`CMD` is the one that runs when a container starts.", "Container চালু হলে কাজ করে `CMD`।"],
    },
    {
      q: ["The Dockerfile has `EXPOSE 4000`, and you set no port anywhere else. Can your browser reach the program?", "Dockerfile-এ `EXPOSE 4000` আছে, আর কোথাও Port ঠিক করেননি। ব্রাউজার থেকে কি প্রোগ্রামটি পাওয়া যাবে?"],
      a: [["No, `EXPOSE` only notes the port", "না, `EXPOSE` শুধু Port-টি লিখে রাখে"], ["Yes, `EXPOSE` opens the port", "হ্যাঁ, `EXPOSE` Port-টি খুলে দেয়"], ["Yes, but only after a restart", "হ্যাঁ, তবে আবার চালু করার পর"]],
      why: ["You also need a port mapping, for example `\"8080:4000\"`.", "এর সঙ্গে Port Mapping-ও লাগে, যেমন `\"8080:4000\"`।"],
    },
    {
      q: ["Why is `CMD [\"node\", \"dist/server.js\"]` better than `CMD npm start`?", "`CMD npm start`-এর চেয়ে `CMD [\"node\", \"dist/server.js\"]` ভালো কেন?"],
      a: [["The signal to stop reaches the program", "থামার সংকেত প্রোগ্রামের কাছে পৌঁছায়"], ["The program is compiled at every start", "প্রতিবার চালুর সময় প্রোগ্রাম তৈরি হয়"], ["The container can then use more memory", "Container তখন বেশি মেমোরি পায়"]],
      why: ["Otherwise a shell and npm stand in between, and Docker may have to kill the program after ten seconds.", "না হলে মাঝখানে Shell ও npm থাকে, আর দশ সেকেন্ড পর Docker-কে জোর করে প্রোগ্রাম বন্ধ করতে হতে পারে।"],
    },
  ],
  dockerignore: [
    {
      q: ["One step copies `.env` into the image and a later one deletes it. Is it safe?", "এক ধাপে `.env` Image-এ কপি হলো, পরের ধাপে মুছে গেল। এটি কি নিরাপদ?"],
      a: [["No, it is still in the earlier layer", "না, আগের Layer-এ থেকে যায়"], ["Yes, it is gone", "হ্যাঁ, মুছে গেছে"], ["Yes, if the image is small", "হ্যাঁ, Image ছোট হলে"]],
      why: ["Put `.env` in `.dockerignore`, so that it is never copied.", "`.env`-কে `.dockerignore`-এ লিখুন, যাতে কখনো কপিই না হয়।"],
    },
    {
      q: ["The image installs its own packages for Linux. Which of these belongs in `.dockerignore`?", "Image নিজেই Linux-এর উপযোগী Package ইনস্টল করে। এগুলোর কোনটি `.dockerignore`-এ লিখবেন?"],
      a: ["`node_modules`", "`package.json`", "`src`"],
      why: ["The build needs `package.json` and `src`, but not the packages from your own computer.", "Image তৈরিতে `package.json` ও `src` লাগে, কিন্তু আপনার কম্পিউটারের Package লাগে না।"],
    },
    {
      q: ["What does `.dockerignore` do that `.gitignore` doesn't?", "`.gitignore` করে না, কিন্তু `.dockerignore` করে, এমন কাজ কোনটি?"],
      a: [["It keeps files out of the image", "ফাইলকে Image-এর বাইরে রাখে"], ["It keeps files out of GitHub", "ফাইলকে GitHub-এর বাইরে রাখে"], ["It deletes files on your disk", "আপনার ডিস্ক থেকে ফাইল মুছে ফেলে"]],
      why: ["Docker doesn't read `.gitignore`. A `.env` that Git leaves out could still get into the image.", "Docker `.gitignore` পড়ে না। Git যে `.env` বাদ দেয়, সেটিও তাই Image-এ ঢুকে যেতে পারে।"],
    },
  ],
  "port-mapping": [
    {
      q: ['What does `"8080:4000"` mean?', '`"8080:4000"` মানে কী?'],
      a: [["Port 8080 on your computer leads to 4000 in the container", "আপনার কম্পিউটারের 8080 যায় Container-এর 4000-এ"], ["Port 4000 on your computer leads to 8080 in the container", "আপনার কম্পিউটারের 4000 যায় Container-এর 8080-এ"], ["The container uses both ports", "Container দুটি Port-ই ব্যবহার করে"]],
      why: ["The left number is yours, and the right one belongs to the container.", "বাঁয়ের সংখ্যা আপনার, ডানেরটি Container-এর।"],
    },
    {
      q: ["The API listens on port 4000 in its container. You want to open `http://localhost:9000`. What do you write?", "Container-এর ভেতরে API অপেক্ষা করে 4000 নম্বর Port-এ। আপনি `http://localhost:9000` খুলতে চান। কী লিখবেন?"],
      a: ['`"9000:4000"`', '`"4000:9000"`', '`"9000:9000"`'],
      why: ["Your computer's port stands on the left, the container's port on the right.", "বাঁ পাশে আপনার কম্পিউটারের Port, ডান পাশে Container-এর Port।"],
    },
    {
      q: ["The mapping is right, but the program in the container listens on `localhost`. What happens?", "Port Mapping ঠিক আছে, কিন্তু Container-এর প্রোগ্রাম `localhost`-এ অপেক্ষা করছে। কী হবে?"],
      a: [["Requests from outside never arrive", "বাইরের অনুরোধ কখনো পৌঁছাবে না"], ["Docker looks for another free port", "Docker অন্য একটি খালি Port খুঁজবে"], ["The whole network can use the port", "পুরো নেটওয়ার্ক Port-টি ব্যবহার করতে পারবে"]],
      why: ["There, `localhost` means the container itself. Let the program listen on `0.0.0.0`.", "সেখানে `localhost` মানে Container নিজেই। প্রোগ্রামকে `0.0.0.0`-তে অপেক্ষা করতে দিন।"],
    },
  ],
  "environment-variables": [
    {
      q: ["What does `${API_PORT:-8080}` do in a Compose file?", "Compose ফাইলে `${API_PORT:-8080}` কী করে?"],
      a: [["Uses 8080 if `API_PORT` has no value", "`API_PORT`-এর মান না থাকলে 8080 নেয়"], ["Subtracts 8080", "8080 বিয়োগ করে"], ["Stops if `API_PORT` has no value", "`API_PORT`-এর মান না থাকলে থেমে যায়"]],
      why: ["The form with `:?` is the one that stops with a message.", "মান না থাকলে বার্তা দিয়ে থামে `:?` দেওয়া রূপটি।"],
    },
    {
      q: ["The Compose file says `${DB_PASSWORD:?Copy .env.example to .env first}`, but there is no `.env`. What happens?", "Compose ফাইলে আছে `${DB_PASSWORD:?Copy .env.example to .env first}`, কিন্তু `.env` নেই। কী হবে?"],
      a: [["Compose stops and shows the message", "Compose বার্তাটি দেখিয়ে থেমে যাবে"], ["Compose starts with an empty password", "Compose ফাঁকা পাসওয়ার্ড দিয়ে চালু হবে"], ["Compose uses the message as password", "Compose বার্তাটিকেই পাসওয়ার্ড ধরবে"]],
      why: ["`:?` makes a value required. With `:-`, Compose would use the text behind it as the value.", "`:?` মানে মানটি থাকতেই হবে। `:-` হলে Compose তার পরের লেখাটিই মান হিসেবে নিত।"],
    },
    {
      q: ["Why doesn't a password belong in an `ENV` line of the Dockerfile?", "Dockerfile-এর `ENV` লাইনে পাসওয়ার্ড লেখা উচিত নয় কেন?"],
      a: [["Everyone with the image can read it", "Image যাঁর কাছে আছে, তিনিই পড়তে পারেন"], ["Docker forgets it after every start", "প্রতিবার চালুর পর Docker তা ভুলে যায়"], ["`ENV` works only while building", "`ENV` শুধু Image তৈরির সময় কাজ করে"]],
      why: ["It becomes part of the image. Give secrets to the container when it starts.", "এটি Image-এর অংশ হয়ে যায়। গোপন তথ্য Container চালু করার সময় দিন।"],
    },
  ],
  logs: [
    {
      q: ["Where should a program in a container write its messages?", "Container-এর প্রোগ্রাম তার বার্তা কোথায় লিখবে?"],
      a: [["To the console", "Console-এ"], ["To a file in the container", "Container-এর একটি ফাইলে"], ["To an email", "ইমেইলে"]],
      why: ["Docker collects what the program prints, and `docker compose logs` shows it.", "প্রোগ্রাম যা ছাপায় Docker তা জমা করে, আর `docker compose logs` তা দেখায়।"],
    },
    {
      q: ["The service `api` stopped a minute ago. Which command shows you the reason?", "`api` Service এক মিনিট আগে থেমে গেছে। কোন কমান্ডে কারণ দেখা যাবে?"],
      a: ["`docker compose logs --tail 20 api`", "`docker compose up --build api`", "`docker compose exec api sh`"],
      why: ["The reason is usually in the last lines. `exec` works only while the container is running.", "কারণটি সাধারণত শেষ কয়েক লাইনেই থাকে। `exec` কাজ করে শুধু Container চলতে থাকলে।"],
    },
    {
      q: ["After some months, logs have filled the disk of the server. Which settings were missing?", "কয়েক মাস পর Log জমে সার্ভারের ডিস্ক ভরে গেল। কোন সেটিং দেওয়া হয়নি?"],
      a: [["`max-size` and `max-file`", "`max-size` ও `max-file`"], ["`--follow` and `--tail`", "`--follow` ও `--tail`"], ["`ports` and `networks`", "`ports` ও `networks`"]],
      why: ["By default, Docker keeps logs without a size limit. Set both under `logging` in the Compose file.", "আলাদা করে না বললে Docker সীমা ছাড়াই Log জমায়। Compose ফাইলের `logging` অংশে দুটিই ঠিক করে দিন।"],
    },
  ],
  "layer-caching": [
    {
      q: ["What do you copy first, so that builds stay fast?", "Build দ্রুত রাখতে আগে কোনটি কপি করবেন?"],
      a: [["`package.json` and the lock file", "`package.json` ও Lock ফাইল"], ["All files with `COPY . .`", "`COPY . .` দিয়ে সব ফাইল"], ["The `node_modules` folder", "`node_modules` ফোল্ডার"]],
      why: ["The packages are then installed again only when that list changes.", "তাহলে ওই তালিকা বদলালে তবেই প্যাকেজ আবার ইনস্টল হয়।"],
    },
    {
      q: ["The Dockerfile copies the package files first and `src` later. You change one line in `src`. Which step runs again?", "Dockerfile আগে Package-এর ফাইল, পরে `src` কপি করে। আপনি `src`-এর একটি লাইন বদলালেন। কোন ধাপটি আবার চলবে?"],
      a: ["`RUN npm run build`", "`RUN npm ci`", "`COPY package.json package-lock.json ./`"],
      why: ["Only the changed step and the ones after it run again. The earlier layers are reused.", "শুধু বদলে যাওয়া ধাপ ও তার পরের ধাপগুলো আবার চলে। আগের স্তরগুলো আবার ব্যবহার হয়।"],
    },
    {
      q: ["Why is `COPY . .` before `npm ci` a bad idea?", "`npm ci`-এর আগে `COPY . .` লেখা ভালো নয় কেন?"],
      a: [["Any small change installs all packages again", "সামান্য কিছু বদলালেই সব Package আবার ইনস্টল হয়"], ["The packages then end up on your own computer", "Package তখন আপনার কম্পিউটারে চলে যায়"], ["Docker can't copy a folder and its files at once", "Docker একসঙ্গে ফোল্ডার ও ফাইল কপি করতে পারে না"]],
      why: ["Every change in any file makes that layer new, and all later steps run again.", "যেকোনো ফাইল বদলালেই স্তরটি নতুন হয়ে যায়, আর পরের সব ধাপ আবার চলে।"],
    },
  ],
  "multi-stage-builds": [
    {
      q: ["Why does a Dockerfile have several `FROM` lines?", "একটি Dockerfile-এ কয়েকটি `FROM` থাকে কেন?"],
      a: [["To leave the build tools out of the final image", "Build-এর টুলগুলো শেষ Image থেকে বাদ দিতে"], ["To run several containers", "কয়েকটি Container চালাতে"], ["To support Windows", "Windows-এ চালাতে"]],
      why: ["The last stage takes only the result, so the image is smaller and safer.", "শেষ ধাপ শুধু ফলাফলটি নেয়। তাই Image ছোট ও বেশি নিরাপদ হয়।"],
    },
    {
      q: ["What does `COPY --from=build /app/dist ./dist` do?", "`COPY --from=build /app/dist ./dist` কী করে?"],
      a: [["It takes the result from an earlier stage", "আগের পর্যায় থেকে তৈরি জিনিসটি নেয়"], ["It takes the folder from your computer", "আপনার কম্পিউটার থেকে ফোল্ডারটি নেয়"], ["It builds the program one more time", "প্রোগ্রামটি আরেকবার তৈরি করে"]],
      why: ["`build` is the name of a stage. Everything else in that stage is left behind.", "`build` একটি পর্যায়ের নাম। ওই পর্যায়ের বাকি সবকিছু সেখানেই পড়ে থাকে।"],
    },
    {
      q: ["The final image still contains TypeScript and the test tools. Which command was forgotten in the first stage?", "চূড়ান্ত Image-এ TypeScript ও পরীক্ষার সরঞ্জাম রয়ে গেছে। প্রথম পর্যায়ে কোন কমান্ডটি বাদ পড়েছে?"],
      a: ["`npm prune --omit=dev`", "`npm run build`", "`npm ci`"],
      why: ["It removes the development packages before `node_modules` is copied into the final image.", "`node_modules` চূড়ান্ত Image-এ কপি হওয়ার আগে এটি Development-এর Package বাদ দেয়।"],
    },
  ],
  volumes: [
    {
      q: ["You delete the database container. What keeps the data?", "ডেটাবেসের Container মুছে ফেললেন। তথ্য কোথায় থেকে যাবে?"],
      a: [["A volume", "Volume-এ"], ["The image", "Image-এ"], ["The container's log", "Container-এর Log-এ"]],
      why: ["A volume lies outside the container, so it survives.", "Volume থাকে Container-এর বাইরে, তাই টিকে যায়।"],
    },
    {
      q: ["You run `docker compose down --volumes`. What happens to the data of the database?", "`docker compose down --volumes` চালালেন। ডেটাবেসের তথ্যের কী হবে?"],
      a: [["It is deleted", "মুছে যাবে"], ["It stays in the volume", "Volume-এ থেকে যাবে"], ["It moves into the image", "Image-এ চলে যাবে"]],
      why: ["Without `--volumes`, only the containers are removed and the data stays.", "`--volumes` না লিখলে শুধু Container মুছে যায়, তথ্য থেকে যায়।"],
    },
    {
      q: ["You change `init.sql` and start again, but the database looks the same. Why?", "`init.sql` বদলে আবার চালু করলেন, কিন্তু ডেটাবেস আগের মতোই আছে। কেন?"],
      a: [["PostgreSQL runs it only if the volume is empty", "Volume খালি থাকলেই কেবল PostgreSQL এটি চালায়"], ["PostgreSQL can't read a file from your project", "PostgreSQL আপনার প্রকল্পের ফাইল পড়তে পারে না"], ["PostgreSQL runs it only after the first query", "PostgreSQL এটি চালায় প্রথম Query-র পরে"]],
      why: ["While you practice, you can delete the volume. For real data, use migrations.", "অনুশীলনের সময় Volume মুছে ফেলতে পারেন। সত্যিকারের তথ্যের জন্য Migration ব্যবহার করুন।"],
    },
  ],
  networks: [
    {
      q: ["From the API's container, how do you reach the service `db`?", "API-এর Container থেকে `db` Service-এ কীভাবে পৌঁছাবেন?"],
      a: ["`db:5432`", "`localhost:5432`", "`127.0.0.1:5432`"],
      why: ["Containers find each other by name. `localhost` is the API's own container.", "Container-রা নাম দিয়ে একে অপরকে খুঁজে পায়। `localhost` মানে API-এর নিজের Container।"],
    },
    {
      q: ["The database is only in a network with `internal: true`. What can't it do?", "ডেটাবেস শুধু এমন Network-এ আছে, যেখানে `internal: true` লেখা। এটি কী করতে পারবে না?"],
      a: [["Reach the internet", "ইন্টারনেটে যেতে"], ["Answer the API", "API-কে উত্তর দিতে"], ["Store any data", "তথ্য জমা রাখতে"]],
      why: ["Containers in this network can talk to each other, but not to the internet.", "এই Network-এর Container-গুলো একে অপরের সঙ্গে যোগাযোগ করতে পারে, কিন্তু ইন্টারনেটের সঙ্গে নয়।"],
    },
    {
      q: ["Why is the API in both networks, `public` and `private`?", "API `public` ও `private` দুটি Network-এই আছে কেন?"],
      a: [["You must reach it, and it must reach the database", "আপনাকে API-তে, আর API-কে ডেটাবেসে পৌঁছাতে হয়"], ["It needs a second network if the first one fails", "প্রথমটি নষ্ট হলে দ্বিতীয় একটি Network লাগে"], ["Each container must be in at least two networks", "প্রতিটি Container-কে অন্তত দুটি Network-এ থাকতে হয়"]],
      why: ["The database is only in `private`, so nobody can reach it from outside.", "ডেটাবেস আছে শুধু `private`-এ, তাই বাইরে থেকে কেউ সেখানে পৌঁছাতে পারে না।"],
    },
  ],
  "docker-compose": [
    {
      q: ["The API starts before PostgreSQL is ready. What helps?", "PostgreSQL তৈরি হওয়ার আগেই API চালু হচ্ছে। কী করলে কাজ হবে?"],
      a: [["`depends_on` with `condition: service_healthy`", "`condition: service_healthy`-সহ `depends_on`"], ["`depends_on: [db]`", "`depends_on: [db]`"], ["Writing `db` first in the file", "ফাইলে `db` আগে লেখা"]],
      why: ["Without the condition, Compose waits only for the container to start, not for the database.", "শর্ত না দিলে Compose শুধু Container চালু হওয়া পর্যন্ত অপেক্ষা করে, ডেটাবেস তৈরি হওয়া পর্যন্ত নয়।"],
    },
    {
      q: ["You changed the code of the API. Which command builds the image again and starts everything?", "API-র কোড বদলেছেন। কোন কমান্ড আবার Image তৈরি করে সবকিছু চালু করবে?"],
      a: ["`docker compose up --build --detach`", "`docker compose exec api npm start`", "`docker compose ps --all`"],
      why: ["`--build` makes a new image with your code, and `--detach` keeps everything in the background.", "`--build` আপনার কোড দিয়ে নতুন Image তৈরি করে, আর `--detach` সবকিছু আড়ালে চালায়।"],
    },
    {
      q: ["What is better about a Compose file than several `docker run` commands?", "কয়েকটি `docker run` কমান্ডের চেয়ে একটি Compose ফাইল ভালো কেন?"],
      a: [["One file describes all containers together", "একটি ফাইলেই সব Container-এর বর্ণনা থাকে"], ["One container then holds all the programs", "একটি Container-এই সব প্রোগ্রাম চলে"], ["The programs then run without any images", "প্রোগ্রামগুলো Image ছাড়াই চলে"]],
      why: ["One command starts them all, with the same ports, volumes and networks for everybody.", "একটি কমান্ডেই সব চালু হয়, আর সবার জন্য Port, Volume ও Network একই থাকে।"],
    },
  ],
  healthchecks: [
    {
      q: ["A container becomes `unhealthy`. What does plain Docker do?", "একটি Container `unhealthy` হলো। শুধু Docker কী করে?"],
      a: [["It only shows the state", "শুধু অবস্থাটি দেখায়"], ["It restarts the container", "Container আবার চালু করে"], ["It deletes the container", "Container মুছে ফেলে"]],
      why: ["`restart` helps when a program ends. You have to watch the health state yourself.", "প্রোগ্রাম বন্ধ হলে `restart` কাজে লাগে। Health-এর অবস্থা নিজেকেই দেখতে হয়।"],
    },
    {
      q: ["A `healthy` container has `retries: 10`. One check fails, and the next one works. What is its state now?", "একটি `healthy` Container-এ `retries: 10` লেখা। একবার যাচাই ব্যর্থ হলো, পরেরবার সফল। এখন তার অবস্থা কী?"],
      a: [["Still `healthy`", "এখনো `healthy`"], ["Now `unhealthy`", "এখন `unhealthy`"], ["Stopped by Docker", "Docker থামিয়ে দিয়েছে"]],
      why: ["It becomes `unhealthy` only after ten failures in a row.", "পরপর দশবার ব্যর্থ হলে তবেই তা `unhealthy` হয়।"],
    },
    {
      q: ["Why does the check for PostgreSQL use `-h 127.0.0.1`?", "PostgreSQL-এর যাচাইয়ে `-h 127.0.0.1` লেখা হয় কেন?"],
      a: [["To wait until it is open to the network", "নেটওয়ার্ক থেকে পাওয়া পর্যন্ত অপেক্ষা করতে"], ["To let other computers run the check", "অন্য কম্পিউটারকেও যাচাই করতে দিতে"], ["To make the check faster than before", "যাচাইটি আগের চেয়ে দ্রুত করতে"]],
      why: ["On the first start, PostgreSQL prepares its data first. Without this, the check could say “ready” too early.", "প্রথমবার চালু হলে PostgreSQL আগে নিজের তথ্য গুছিয়ে নেয়। এটি না লিখলে যাচাই আগেভাগেই “প্রস্তুত” বলতে পারত।"],
    },
  ],
  "signals-and-pid-1": [
    {
      q: ["`docker stop` takes ten seconds every time. What does this usually mean?", "`docker stop` চালালে প্রতিবার দশ সেকেন্ড লাগে। সাধারণত এর অর্থ কী?"],
      a: [["The program doesn't react to `SIGTERM`", "প্রোগ্রামটি `SIGTERM`-এ সাড়া দেয় না"], ["Docker saves the volumes during this time", "Docker তখন Volume-এর তথ্য জমা রাখে"], ["The image is too large for the computer", "Image-টি এই কম্পিউটারের জন্য বেশি বড়"]],
      why: ["Docker waits ten seconds for a clean end. Then it sends `SIGKILL`.", "ঠিকভাবে থামার জন্য Docker দশ সেকেন্ড অপেক্ষা করে। তারপর `SIGKILL` পাঠায়।"],
    },
    {
      q: ["Which line makes `node` the process that gets the signal, without a shell in between?", "কোন লাইনে মাঝখানে কোনো Shell ছাড়াই `node` নিজে সংকেত পায়?"],
      a: ["`CMD [\"node\", \"server.js\"]`", "`CMD node server.js`", "`CMD \"node server.js\"`"],
      why: ["Only the form with square brackets starts the program directly. The other two go through `/bin/sh -c`.", "শুধু বন্ধনী দেওয়া রূপটি প্রোগ্রাম সরাসরি চালু করে। বাকি দুটি চলে `/bin/sh -c`-এর মাধ্যমে।"],
    },
    {
      q: ["What does `init: true` add in a Compose file?", "Compose ফাইলে `init: true` লিখলে কী যোগ হয়?"],
      a: [["A small first process that passes signals on", "সংকেত পৌঁছে দেওয়ার ছোট Process"], ["A script that fills the database at the start", "শুরুতে ডেটাবেস ভরার একটি Script"], ["A longer waiting time before the hard stop", "জোর করে থামানোর আগে আরও বেশি সময়"]],
      why: ["It runs as PID 1, passes `SIGTERM` to your program and cleans up finished processes.", "এটি PID 1 হিসেবে চলে, আপনার প্রোগ্রামকে `SIGTERM` পৌঁছে দেয় এবং শেষ হওয়া Process পরিষ্কার করে।"],
    },
  ],
  "container-security": [
    {
      q: ["An API runs with `read_only: true`, but it has to write temporary files. What do you add?", "একটি API চলে `read_only: true` দিয়ে, কিন্তু তাকে অস্থায়ী ফাইল লিখতে হয়। কী যোগ করবেন?"],
      a: [["A `tmpfs` for `/tmp`", "`/tmp`-এর জন্য `tmpfs`"], ["`privileged: true`", "`privileged: true`"], ["`USER root`", "`USER root`"]],
      why: ["Then there is exactly one place for writing, and it's gone when the container stops.", "তখন লেখার জায়গা থাকে ঠিক একটি, আর Container থামলে সেটিও মুছে যায়।"],
    },
    {
      q: ["What does `cap_drop: [ALL]` take away?", "`cap_drop: [ALL]` কী সরিয়ে নেয়?"],
      a: [["Special rights that belong to root", "root-এর বিশেষ অধিকারগুলো"], ["All ports that are open to the network", "নেটওয়ার্কে খোলা সব Port"], ["All environment variables with passwords", "পাসওয়ার্ড থাকা সব Environment Variable"]],
      why: ["Linux splits the power of root into single capabilities. Most web programs need none of them.", "Linux root-এর ক্ষমতাকে আলাদা আলাদা Capability-তে ভাগ করে। বেশির ভাগ ওয়েব প্রোগ্রামের একটিও লাগে না।"],
    },
    {
      q: ["A `Dockerfile` has `ENV API_KEY=abc123`, and the image is on Docker Hub. Who can read the key?", "একটি `Dockerfile`-এ আছে `ENV API_KEY=abc123`, আর Image-টি Docker Hub-এ রাখা। Key-টি কে পড়তে পারে?"],
      a: [["Everybody who can pull the image", "Image-টি যে নামাতে পারে, সে-ই"], ["Only the user `node` in the container", "শুধু Container-এর ব্যবহারকারী `node`"], ["Nobody, because images are encrypted", "কেউ না, কারণ Image এনক্রিপ্ট করা থাকে"]],
      why: ["`ENV` is part of the image. Give the key to the container when it starts.", "`ENV` Image-এরই অংশ। Key দিন Container চালু করার সময়।"],
    },
  ],
  "resource-limits": [
    {
      q: ["A container has ended with code 137. What do you know for certain?", "একটি Container শেষ হয়েছে ১৩৭ দিয়ে। নিশ্চিতভাবে কী জানা গেল?"],
      a: [["`SIGKILL` ended the program", "`SIGKILL` তাকে বন্ধ করেছে"], ["The memory limit is too low", "মেমোরির সীমা খুব কম ছিল"], ["The program finished its work", "প্রোগ্রাম তার কাজ শেষ করেছে"]],
      why: ["137 is 128 + 9, and 9 is `SIGKILL`. Memory is only one possible reason, so check `OOMKilled`.", "১৩৭ মানে ১২৮ + ৯, আর ৯ হলো `SIGKILL`। মেমোরি একটি সম্ভাব্য কারণ মাত্র, তাই `OOMKilled` দেখুন।"],
    },
    {
      q: ["A container with `cpus: 0.5` has a lot of work. What happens?", "`cpus: 0.5` দেওয়া একটি Container-এর হাতে অনেক কাজ। কী হবে?"],
      a: [["It works more slowly", "সে ধীরে কাজ করবে"], ["It ends with an error", "সে ত্রুটি দিয়ে থেমে যাবে"], ["It borrows memory", "সে বাড়তি মেমোরি ধার নেবে"]],
      why: ["Processor time can be shared out in small pieces. Memory can't, so there the kernel has to kill a process.", "প্রসেসরের সময় অল্প অল্প করে ভাগ করা যায়। মেমোরি যায় না, তাই সেখানে Kernel-কে একটি Process বন্ধ করতে হয়।"],
    },
    {
      q: ["No limit is set, and one container has a memory leak. What is the risk?", "কোনো সীমা দেওয়া নেই, আর একটি Container-এ Memory Leak আছে। ঝুঁকি কী?"],
      a: [["Other programs on the computer may be killed", "অন্য প্রোগ্রামও বন্ধ হয়ে যেতে পারে"], ["Docker moves the container to another computer", "Docker তাকে অন্য কম্পিউটারে সরিয়ে নেয়"], ["Its image on the disk becomes larger every day", "ডিস্কে তার Image প্রতিদিন বড় হতে থাকে"]],
      why: ["If the whole computer runs out of memory, the kernel may kill any process, even Docker itself.", "পুরো কম্পিউটারের মেমোরি ফুরিয়ে গেলে Kernel যেকোনো Process বন্ধ করতে পারে, এমনকি Docker-ও।"],
    },
  ],
  "build-secrets-and-cache": [
    {
      q: ["Why is `ARG NPM_TOKEN` a bad way to give a token to the build?", "Image তৈরির সময় `ARG NPM_TOKEN` দিয়ে Token দেওয়া ঠিক নয় কেন?"],
      a: [["`docker history` can show it", "`docker history`-তে তা দেখা যায়"], ["`ARG` works only for numbers", "`ARG` শুধু সংখ্যার জন্যই কাজ করে"], ["It slows down every later build", "পরের প্রতিটি Build ধীর হয়ে যায়"]],
      why: ["Use a secret mount. Its file exists only while the step runs.", "তার বদলে Secret Mount ব্যবহার করুন। সেই ফাইল থাকে শুধু ধাপটি চলার সময়।"],
    },
    {
      q: ["`RUN --mount=type=secret,id=token cat /run/secrets/token > .env` Is the token safe?", "`RUN --mount=type=secret,id=token cat /run/secrets/token > .env` এতে Token কি নিরাপদ?"],
      a: [["No, `.env` is now part of the layer", "না, `.env` এখন স্তরের অংশ"], ["Yes, because the mount protects it", "হ্যাঁ, Mount সেটিকে রক্ষা করে"], ["Yes, if a later step deletes `.env`", "হ্যাঁ, পরের ধাপে `.env` মুছে দিলে"]],
      why: ["The mount disappears, but the copy stays. Deleting it later doesn't change the earlier layer.", "Mount চলে যায়, কিন্তু কপিটি থাকে। পরে মুছলেও আগের স্তর বদলায় না।"],
    },
    {
      q: ["`package-lock.json` has changed. How does `type=cache` for `/root/.npm` help?", "`package-lock.json` বদলেছে। `/root/.npm`-এর জন্য `type=cache` কীভাবে সাহায্য করে?"],
      a: [["Only new packages are downloaded", "শুধু নতুন Package ডাউনলোড হয়"], ["`npm ci` doesn't have to run again", "`npm ci` আর চালাতে হয় না"], ["The packages go into the final image", "Package-গুলো চূড়ান্ত Image-এ যায়"]],
      why: ["The layer has to be built again, but the downloads from last time are still in the cache folder.", "স্তরটি নতুন করে তৈরি হয়, তবে আগেরবারের ডাউনলোডগুলো Cache-এর ফোল্ডারে রয়ে গেছে।"],
    },
  ],
  "multi-platform-images": [
    {
      q: ["You build an image on a new Mac, and the amd64 server reports `exec format error`. What is the reason?", "নতুন Mac-এ একটি Image তৈরি করলেন, আর amd64 সার্ভার দেখাল `exec format error`। কারণ কী?"],
      a: [["The image was built for arm64", "Image-টি arm64-এর"], ["The server has too little memory", "সার্ভারে মেমোরি কম"], ["The `Dockerfile` has no `EXPOSE`", "`Dockerfile`-এ `EXPOSE` নেই"]],
      why: ["Without `--platform`, the build uses the processor of your own computer.", "`--platform` না লিখলে আপনার নিজের কম্পিউটারের প্রসেসরের জন্যই Image তৈরি হয়।"],
    },
    {
      q: ["What is in a manifest list?", "Manifest List-এ কী থাকে?"],
      a: [["Which version belongs to which platform", "কোন সংস্করণ কোন Platform-এর জন্য"], ["Which containers are running at the moment", "এই মুহূর্তে কোন কোন Container চলছে"], ["Which users may download the image", "কোন কোন মানুষ Image-টি নামাতে পারেন"]],
      why: ["Docker reads the list when it pulls the image, and takes the version that fits.", "Image নামানোর সময় Docker তালিকাটি পড়ে এবং যে সংস্করণটি মেলে সেটি নেয়।"],
    },
    {
      q: ["Why can a build for `linux/amd64,linux/arm64` take much longer than usual?", "`linux/amd64,linux/arm64`-এর জন্য Image তৈরি করতে অনেক বেশি সময় লাগতে পারে কেন?"],
      a: [["The foreign processor is imitated", "অন্য প্রসেসরটির নকল করতে হয়"], ["Docker tests both on real servers", "Docker দুটিকেই সত্যিকারের সার্ভারে পরীক্ষা করে"], ["Every file is stored without layers", "প্রতিটি ফাইল কোনো স্তর ছাড়া জমা হয়"]],
      why: ["QEMU translates each instruction of the other processor. That's easy to use, but slow.", "QEMU অন্য প্রসেসরের প্রতিটি নির্দেশ অনুবাদ করে। এটি ব্যবহার করা সহজ, কিন্তু ধীর।"],
    },
  ],
};
