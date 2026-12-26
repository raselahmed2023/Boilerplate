// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "images-vs-containers": [
    {
      q: ["What is the difference between an image and a container?", "Image ও Container-এর পার্থক্য কী?"],
      a: ["An image is a package that doesn't change: the program, its runtime and the files of a small Linux system. A container is a running copy of it. It's like a recipe and the dish: from one image, I can start many containers.", "Image হলো এমন একটি প্যাকেট যা বদলায় না। এতে থাকে প্রোগ্রাম, তা চালানোর পরিবেশ ও ছোট একটি Linux-এর ফাইল। Container হলো তার চলমান রূপ। যেন রান্নার প্রণালি আর রাঁধা খাবার: একটি Image থেকে অনেক Container চালু করা যায়।"],
    },
    {
      q: ["How does a container differ from a virtual machine?", "Container ও Virtual Machine-এর মধ্যে তফাত কী?"],
      a: ["A virtual machine is a full computer with its own operating system and kernel. A container uses the kernel that is already running and brings only its own files and programs. That's why it starts quickly and stays small. In return, a virtual machine is separated more strictly.", "Virtual Machine পুরো একটি কম্পিউটারের মতো, তার নিজের Operating System ও Kernel থাকে। Container আগে থেকে চলতে থাকা Kernel-ই ব্যবহার করে, সঙ্গে আনে শুধু নিজের ফাইল ও প্রোগ্রাম। তাই এটি দ্রুত চালু হয় ও ছোট থাকে। তবে Virtual Machine বেশি কড়াভাবে আলাদা থাকে।"],
    },
  ],
  "dockerfile-anatomy": [
    {
      q: ["What is a Dockerfile? Name some of its steps.", "Dockerfile কী? এর কয়েকটি ধাপের নাম বলুন।"],
      a: ["A Dockerfile is a list of steps that builds an image. `FROM` chooses the image to start from, `COPY` brings in my files, and `RUN` runs a command during the build. `CMD` says what to run when a container starts.", "Dockerfile হলো একের পর এক ধাপের তালিকা, যা দিয়ে Image তৈরি হয়। `FROM` ঠিক করে কোন Image থেকে শুরু হবে, `COPY` আমার ফাইল আনে, আর `RUN` Image তৈরির সময় কমান্ড চালায়। Container চালু হলে কী চলবে, তা বলে `CMD`।"],
    },
    {
      q: ["Why should the program in a container not run as root?", "Container-এর প্রোগ্রাম root হিসেবে চালানো উচিত নয় কেন?"],
      a: ["If an attacker takes over the program, they have the same rights as the program. As root, they could change everything in the container, and an escape to the host would be more dangerous. With `USER node`, the program has only the rights it needs.", "আক্রমণকারী প্রোগ্রামটির দখল নিলে প্রোগ্রামের সব অধিকারও পেয়ে যান। root হলে তিনি Container-এর সবকিছু বদলাতে পারতেন, আর সেখান থেকে মূল কম্পিউটারে ঢুকতে পারলে বিপদ আরও বড় হতো। `USER node` লিখলে প্রোগ্রাম শুধু দরকারি অধিকারটুকু পায়।"],
    },
  ],
  dockerignore: [
    {
      q: ["What is `.dockerignore` for?", "`.dockerignore` কেন ব্যবহার করা হয়?"],
      a: ["It lists the files that Docker leaves out when it builds an image. Typical entries are `node_modules`, `dist` and `.env`. So the build is faster, the image is smaller, and no secrets get into it.", "Image তৈরির সময় Docker কোন ফাইলগুলো বাদ দেবে, তার তালিকা এতে থাকে। সাধারণত `node_modules`, `dist` ও `.env` লেখা হয়। তাই Image দ্রুত তৈরি হয়, ছোট থাকে, আর গোপন তথ্য ভেতরে ঢোকে না।"],
    },
    {
      q: ["What can go wrong if `node_modules` isn't in `.dockerignore`?", "`.dockerignore`-এ `node_modules` না লিখলে কী সমস্যা হতে পারে?"],
      a: ["Docker then has to read this huge folder, so the build is slow. With `COPY . .`, the packages of my computer also get into the image and can replace the ones installed there. Some packages are made for Windows or macOS and don't work on Linux.", "তখন Docker-কে বিশাল এই ফোল্ডারটি পড়তে হয়, তাই Image তৈরি হতে দেরি হয়। `COPY . .` লিখলে আমার কম্পিউটারের Package-ও Image-এ ঢুকে যায় এবং সেখানে ইনস্টল করা Package-এর জায়গা নিতে পারে। কিছু Package শুধু Windows বা macOS-এর জন্য তৈরি, সেগুলো Linux-এ চলে না।"],
    },
  ],
  "port-mapping": [
    {
      q: ["What is port mapping, and why do we need it?", "Port Mapping কী? এটি লাগে কেন?"],
      a: ["A container has its own network, so its ports aren't open to my computer. Port mapping connects a port of my computer to a port of the container. With `\"8080:4000\"`, I open port 8080, and the container answers on 4000.", "Container-এর নিজস্ব নেটওয়ার্ক থাকে, তাই তার Port আমার কম্পিউটার থেকে সরাসরি পাওয়া যায় না। Port Mapping আমার কম্পিউটারের একটি Port-কে Container-এর একটি Port-এর সঙ্গে যুক্ত করে। `\"8080:4000\"` লিখলে আমি 8080 খুলি, আর Container 4000 থেকে উত্তর দেয়।"],
    },
    {
      q: ["Why does the database in this project have no `ports`?", "এই প্রকল্পের ডেটাবেসে কোনো `ports` নেই কেন?"],
      a: ["Only the API needs the database, and it reaches it through the Docker network. An open port would only give strangers one more way in. If I need a port on my own computer, I put `127.0.0.1` in front, so other computers can't use it.", "ডেটাবেস শুধু API-র দরকার, আর API Docker-এর Network দিয়েই সেখানে পৌঁছায়। Port খুলে দিলে অচেনা মানুষের ঢোকার আরেকটি পথ তৈরি হতো। নিজের কম্পিউটারে Port লাগলে সামনে `127.0.0.1` লিখি, যাতে অন্য কম্পিউটার তা ব্যবহার করতে না পারে।"],
    },
  ],
  "environment-variables": [
    {
      q: ["Why do we give settings to a container as environment variables?", "Container-এ সেটিং Environment Variable হিসেবে দেওয়া হয় কেন?"],
      a: ["The same image should run on my computer and on the server. Only the settings differ, such as the address of the database or the password. If they come from outside, I don't have to build a new image for each place.", "একই Image আমার কম্পিউটারেও চলবে, সার্ভারেও চলবে। বদলায় শুধু সেটিং, যেমন ডেটাবেসের ঠিকানা বা পাসওয়ার্ড। সেগুলো বাইরে থেকে দিলে প্রতিটি জায়গার জন্য আলাদা Image তৈরি করতে হয় না।"],
    },
    {
      q: ["What is the difference between `${NAME:-value}` and `${NAME:?message}` in a Compose file?", "Compose ফাইলে `${NAME:-value}` ও `${NAME:?message}`-এর পার্থক্য কী?"],
      a: ["The first form uses a default if the variable has no value. That fits harmless settings such as a port. The second form stops with a message. I use it for passwords, because a forgotten password should be noticed at once and not replaced by a weak default.", "প্রথমটিতে মান না থাকলে আগে থেকে ঠিক করা একটি মান ব্যবহার হয়। Port-এর মতো সাধারণ সেটিংয়ে এটি মানায়। দ্বিতীয়টি বার্তা দেখিয়ে থেমে যায়। পাসওয়ার্ডে এটি ব্যবহার করি, কারণ পাসওয়ার্ড দিতে ভুললে তা সঙ্গে সঙ্গে ধরা পড়া উচিত, দুর্বল কোনো মান বসে যাওয়া নয়।"],
    },
  ],
  logs: [
    {
      q: ["How do you see what a program in a container is doing?", "Container-এর প্রোগ্রাম কী করছে, তা কীভাবে দেখবেন?"],
      a: ["The program prints its messages to the console, and Docker collects them. I read them with `docker compose logs`. With `--follow`, I see new messages as they arrive, and with `--tail 20` only the last 20 lines.", "প্রোগ্রাম তার বার্তা Console-এ ছাপায়, আর Docker সেগুলো জমা রাখে। আমি `docker compose logs` দিয়ে তা পড়ি। `--follow` দিলে নতুন বার্তা আসার সঙ্গে সঙ্গে দেখা যায়, আর `--tail 20` দিলে শুধু শেষ ২০ লাইন।"],
    },
    {
      q: ["Why shouldn't a program write its log into a file inside the container?", "প্রোগ্রাম Container-এর ভেতরের ফাইলে Log লিখলে অসুবিধা কী?"],
      a: ["The file disappears when the container is replaced, often just when I need it. I would also have to go into the container to read it. If the program prints its messages, Docker shows them for all services in the same way, and other tools can collect them.", "Container নতুন করে তৈরি হলে ফাইলটি হারিয়ে যায়, আর প্রায়ই তখনই তা সবচেয়ে বেশি দরকার হয়। পড়তে হলেও Container-এর ভেতরে ঢুকতে হতো। প্রোগ্রাম বার্তা শুধু ছাপালে Docker সব Service-এর জন্য একইভাবে তা দেখায়, অন্য টুলও তা জমা করতে পারে।"],
    },
  ],
  "layer-caching": [
    {
      q: ["What is a layer, and what does Docker do with it at the next build?", "Layer কী? পরেরবার Image তৈরির সময় Docker তা দিয়ে কী করে?"],
      a: ["Steps such as `COPY` and `RUN` each create a layer of the image. At the next build, Docker reuses the layers whose step and files haven't changed. From the first change on, it runs all the later steps again.", "`COPY` ও `RUN`-এর মতো প্রতিটি ধাপ Image-এর একটি স্তর তৈরি করে। পরেরবার যেসব ধাপ ও তার ফাইল বদলায়নি, Docker সেই স্তরগুলো আবার ব্যবহার করে। প্রথম পরিবর্তন থেকে শুরু করে পরের সব ধাপ আবার চলে।"],
    },
    {
      q: ["Every build of your image takes five minutes. What would you look at first?", "আপনার Image তৈরি হতে প্রতিবার পাঁচ মিনিট লাগে। আগে কী দেখবেন?"],
      a: ["I look at the order of the steps. If all files are copied before the packages are installed, every small change installs them again. I copy `package.json` and the lock file first, then run `npm ci`, and copy the code last. A `.dockerignore` also helps.", "আগে ধাপগুলোর ক্রম দেখি। Package ইনস্টলের আগেই সব ফাইল কপি হলে সামান্য পরিবর্তনেও সব আবার ইনস্টল হয়। তাই আগে `package.json` ও Lock ফাইল কপি করি, তারপর `npm ci` চালাই, আর কোড কপি করি শেষে। `.dockerignore`-ও কাজে লাগে।"],
    },
  ],
  "multi-stage-builds": [
    {
      q: ["What is a multi-stage build?", "Multi-Stage Build কী?"],
      a: ["It is a Dockerfile with several `FROM` lines. The first stage has all the tools and builds the program. The last stage starts fresh and copies only the result with `COPY --from`. So the compiler and the source code don't reach the final image.", "এটি এমন একটি Dockerfile, যাতে একাধিক `FROM` থাকে। প্রথম পর্যায়ে সব সরঞ্জাম থাকে, সেখানেই প্রোগ্রাম তৈরি হয়। শেষ পর্যায় নতুন করে শুরু হয় এবং `COPY --from` দিয়ে শুধু তৈরি জিনিসটুকু নেয়। তাই Compiler ও মূল কোড চূড়ান্ত Image-এ যায় না।"],
    },
    {
      q: ["Why is a smaller image not only faster but also safer?", "ছোট Image শুধু দ্রুতই নয়, বেশি নিরাপদও কেন?"],
      a: ["It is downloaded and started more quickly. It also contains fewer programs, and each program can have a security hole or help an attacker who has got in. What isn't in the image can't be attacked and doesn't need updates.", "এটি তাড়াতাড়ি ডাউনলোড ও চালু হয়। এতে প্রোগ্রামও কম থাকে। প্রতিটি প্রোগ্রামেই নিরাপত্তার দুর্বলতা থাকতে পারে, কিংবা ভেতরে ঢুকে পড়া আক্রমণকারীর তা কাজে লাগতে পারে। Image-এ যা নেই, তাতে আক্রমণও করা যায় না, তার হালনাগাদও লাগে না।"],
    },
  ],
  volumes: [
    {
      q: ["What is a volume, and why does a database need one?", "Volume কী? ডেটাবেসের জন্য এটি লাগে কেন?"],
      a: ["A volume is storage that Docker keeps outside the container. Files inside a container disappear when it is deleted, for example at an update. The data of a database must survive that, so it lies in a volume.", "Volume হলো Container-এর বাইরে Docker-এর রাখা একটি জায়গা। Container মুছলে তার ভেতরের ফাইলও হারিয়ে যায়, যেমন নতুন সংস্করণ চালুর সময়। কিন্তু ডেটাবেসের তথ্য থেকে যেতে হবে, তাই তা Volume-এ রাখা হয়।"],
    },
    {
      q: ["When do you use a named volume, and when a bind mount?", "কখন Named Volume আর কখন Bind Mount ব্যবহার করবেন?"],
      a: ["I use a named volume for data that the program creates, such as the files of a database. Docker decides where it lies. I use a bind mount to show the container a file from my project, for example `init.sql`. With `:ro`, the container can only read it.", "প্রোগ্রাম যে তথ্য তৈরি করে, তার জন্য Named Volume ব্যবহার করি, যেমন ডেটাবেসের ফাইল। কোথায় থাকবে, তা Docker ঠিক করে। নিজের প্রকল্পের কোনো ফাইল Container-কে দিতে চাইলে Bind Mount ব্যবহার করি, যেমন `init.sql`। `:ro` লিখলে Container তা শুধু পড়তে পারে।"],
    },
  ],
  networks: [
    {
      q: ["What is a Docker network, and what does Compose do for you here?", "Docker Network কী? এখানে Compose আপনার হয়ে কী করে দেয়?"],
      a: ["A network lets containers talk to each other and separates them from other containers. Compose creates one for each project by itself. In it, the name of a service works as its address, so I never have to look up an IP address that may change.", "Network-এর মাধ্যমে Container-গুলো একে অপরের সঙ্গে যোগাযোগ করে, আর অন্য Container থেকে আলাদা থাকে। Compose প্রতিটি প্রকল্পের জন্য নিজেই একটি Network তৈরি করে। সেখানে Service-এর নামই তার ঠিকানা, তাই বদলে যেতে পারে এমন IP ঠিকানা খুঁজতে হয় না।"],
    },
    {
      q: ["Why would you create your own networks if Compose already makes one?", "Compose নিজেই একটি Network বানায়। তবু নিজে Network বানাবেন কেন?"],
      a: ["In the network that Compose makes, all services can reach each other. With my own networks, I decide who can talk to whom. For example, a website and an API share one, and only the API and the database share another. So a hacked website can't reach the database directly.", "Compose-এর বানানো Network-এ সব Service একে অপরের কাছে পৌঁছাতে পারে। নিজে Network বানালে কে কার সঙ্গে যোগাযোগ করবে তা আমি ঠিক করি। যেমন ওয়েবসাইট ও API থাকে একটিতে, আর API ও ডেটাবেস আরেকটিতে। তাই ওয়েবসাইট দখল হলেও সেখান থেকে সরাসরি ডেটাবেসে পৌঁছানো যায় না।"],
    },
  ],
  "docker-compose": [
    {
      q: ["What is Docker Compose, and when do you use it?", "Docker Compose কী? কখন এটি ব্যবহার করবেন?"],
      a: ["Compose describes several containers in one file and starts them with one command, `docker compose up`. I use it when a program needs more than one container, for example an API and its database. Everybody in the team then gets the same setup.", "Compose একটি ফাইলে কয়েকটি Container-এর বর্ণনা রাখে এবং `docker compose up` কমান্ডে সব একসঙ্গে চালু করে। কোনো প্রোগ্রামের একাধিক Container লাগলে এটি ব্যবহার করি, যেমন API ও তার ডেটাবেস। তাহলে দলের সবার কাছে একই ব্যবস্থা থাকে।"],
    },
    {
      q: ["You have started the project with Compose, but the API doesn't answer. What do you do?", "Compose দিয়ে প্রকল্প চালু করেছেন, কিন্তু API উত্তর দিচ্ছে না। কী করবেন?"],
      a: ["First I look with `docker compose ps --all` whether all services are running and healthy. Then I read `docker compose logs --tail 20 api`, because the reason is usually in the last lines. If the program is running well, I check the port mapping and the address in my browser.", "আগে `docker compose ps --all` দিয়ে দেখি সব Service চলছে ও ঠিক আছে কি না। তারপর `docker compose logs --tail 20 api` পড়ি, কারণ শেষ কয়েক লাইনেই সাধারণত কারণটি থাকে। প্রোগ্রাম ঠিকমতো চললে Port Mapping ও ব্রাউজারে লেখা ঠিকানাটি মিলিয়ে দেখি।"],
    },
  ],
  healthchecks: [
    {
      q: ["What is a healthcheck in Docker?", "Docker-এ Healthcheck কী?"],
      a: ["It is a small command that Docker runs again and again inside the container. It shows whether the program really works, and not only whether it is running. For PostgreSQL, that is `pg_isready`. After several failures in a row, the container is `unhealthy`.", "এটি ছোট একটি কমান্ড, যা Docker কিছুক্ষণ পরপর Container-এর ভেতরে চালায়। এতে বোঝা যায় প্রোগ্রাম শুধু চলছে না, সত্যিই কাজ করছে কি না। PostgreSQL-এর জন্য কমান্ডটি `pg_isready`। পরপর কয়েকবার ব্যর্থ হলে Container `unhealthy` হয়ে যায়।"],
    },
    {
      q: ["How can a container be running and still be useless?", "একটি Container চলছে, তবু তা কোনো কাজে আসছে না, এমন কীভাবে হয়?"],
      a: ["Docker sees only that the process is there. But the program may have lost its database or may hang. `restart: unless-stopped` doesn't help, because the program hasn't ended. A healthcheck makes the problem visible, and I or a system such as Docker Swarm must react to it.", "Docker শুধু দেখে Process-টি আছে। কিন্তু প্রোগ্রামের সঙ্গে ডেটাবেসের সংযোগ ছিঁড়ে যেতে পারে, কিংবা প্রোগ্রাম আটকে যেতে পারে। প্রোগ্রাম বন্ধ হয়নি, তাই `restart: unless-stopped` কাজে আসে না। Healthcheck সমস্যাটি দেখিয়ে দেয়, আর আমাকে বা Docker Swarm-এর মতো ব্যবস্থাকে তাতে সাড়া দিতে হয়।"],
    },
  ],
  "signals-and-pid-1": [
    {
      q: ["What happens step by step when you run `docker stop`?", "`docker stop` চালালে ধাপে ধাপে কী হয়?"],
      a: ["Docker sends `SIGTERM` to the first process in the container. A good program now finishes its open requests, closes the database and ends. If the container is still running after ten seconds, Docker sends `SIGKILL`, and it stops at once. I can change the time with `--timeout`, or with `stop_grace_period` in Compose.", "Docker Container-এর প্রথম Process-কে `SIGTERM` পাঠায়। ভালোভাবে লেখা প্রোগ্রাম তখন হাতের অনুরোধগুলো শেষ করে, ডেটাবেস বন্ধ করে এবং থেমে যায়। দশ সেকেন্ড পরও Container চলতে থাকলে Docker `SIGKILL` পাঠায়, আর সঙ্গে সঙ্গে সব বন্ধ হয়। সময়টি `--timeout` দিয়ে বদলানো যায়, Compose-এ `stop_grace_period` দিয়ে।"],
    },
    {
      q: ["Why is PID 1 special in a container?", "Container-এ PID 1 আলাদা কেন?"],
      a: ["It's the process that gets the signal from Docker, and when it ends, the container ends. Linux also treats it differently: without its own code for `SIGTERM`, the signal has no effect. And PID 1 should clean up finished child processes. A small init program does both jobs, so I set `init: true`.", "Docker-এর সংকেত এই Process-ই পায়, আর এটি শেষ হলে Container-ও শেষ। Linux-ও একে আলাদাভাবে দেখে: `SIGTERM`-এর জন্য নিজের কোড না থাকলে সংকেতটিতে কিছুই হয় না। আবার শেষ হয়ে যাওয়া Child Process পরিষ্কার করার দায়িত্বও PID 1-এর। ছোট একটি Init প্রোগ্রাম দুটি কাজই করে, তাই আমি `init: true` লিখি।"],
    },
  ],
  "container-security": [
    {
      q: ["How do you make a container for a web API more secure?", "একটি ওয়েব API-র Container কীভাবে আরও নিরাপদ করবেন?"],
      a: ["I start with a small image and a normal user, not root. Then I make the file system read-only, with a `tmpfs` for temporary files, drop all capabilities and set `no-new-privileges`. Secrets come in when the container starts and are never in the image. I test after each step, because some programs need one of these rights.", "ছোট একটি Image নিই এবং root-এর বদলে সাধারণ ব্যবহারকারী দিয়ে চালাই। তারপর ফাইল সিস্টেম শুধু পড়ার মতো করে দিই, অস্থায়ী ফাইলের জন্য রাখি `tmpfs`, সব Capability সরাই এবং `no-new-privileges` দিই। গোপন তথ্য দিই Container চালু করার সময়, Image-এ কখনো রাখি না। প্রতিটি ধাপের পর পরীক্ষা করি, কারণ কোনো কোনো প্রোগ্রামের এসব অধিকারের একটি লাগতে পারে।"],
    },
    {
      q: ["Is root inside a container the same as root on the computer?", "Container-এর ভেতরের root আর কম্পিউটারের root কি একই?"],
      a: ["By default it is the same user number, but with fewer rights. Docker keeps only some capabilities, so root in a container can't load kernel modules, for example. But both share one kernel. If there is a hole in it, or if somebody has set `privileged: true`, a root process is far more dangerous. That's why I use `USER`.", "সাধারণভাবে দুজনের User নম্বর একই, তবে Container-এর root-এর অধিকার কম। Docker মাত্র কয়েকটি Capability রেখে দেয়, তাই সে যেমন Kernel-এ Module যোগ করতে পারে না। কিন্তু Kernel দুজনেরই এক। তাতে কোনো ফাঁক থাকলে, বা কেউ `privileged: true` লিখে রাখলে, root হিসেবে চলা Process অনেক বেশি বিপজ্জনক। এ কারণেই আমি `USER` ব্যবহার করি।"],
    },
  ],
  "resource-limits": [
    {
      q: ["A container keeps stopping with exit code 137. How do you find the reason?", "একটি Container বারবার ১৩৭ দিয়ে থেমে যাচ্ছে। কারণ কীভাবে খুঁজবেন?"],
      a: ["137 means that `SIGKILL` ended the program. First I look at `State.OOMKilled` with `docker inspect`. If it's `true`, the memory ran out, and I watch the use with `docker stats`. If it's `false`, somebody used `docker kill`, or the program didn't react to `docker stop` in time.", "১৩৭ মানে `SIGKILL` প্রোগ্রামটি বন্ধ করেছে। প্রথমে `docker inspect` দিয়ে `State.OOMKilled` দেখি। মান `true` হলে মেমোরি ফুরিয়ে গিয়েছিল, তখন `docker stats` দিয়ে ব্যবহার লক্ষ করি। মান `false` হলে হয় কেউ `docker kill` চালিয়েছেন, নয়তো প্রোগ্রাম সময়মতো `docker stop`-এ সাড়া দেয়নি।"],
    },
    {
      q: ["How do you choose a good memory limit?", "মেমোরির সীমা কত দেবেন, তা কীভাবে ঠিক করেন?"],
      a: ["I measure instead of guessing. I run the program with realistic work, watch it with `docker stats`, and set the limit clearly above the highest value. If it's too low, normal work gets killed. If it's too high, it doesn't protect the other containers. All limits together should fit into the memory of the computer.", "অনুমান না করে মেপে দেখি। সত্যিকারের মতো কাজ দিয়ে প্রোগ্রামটি চালাই, `docker stats` দিয়ে লক্ষ করি, আর সবচেয়ে বেশি যে মান পাই তার চেয়ে বেশ কিছুটা ওপরে সীমা দিই। সীমা খুব কম হলে সাধারণ কাজেও প্রোগ্রাম মারা পড়ে। খুব বেশি হলে অন্য Container রক্ষা পায় না। সব সীমার যোগফল কম্পিউটারের মেমোরির মধ্যে থাকা উচিত।"],
    },
  ],
  "build-secrets-and-cache": [
    {
      q: ["Your build needs a token for a private package. How do you pass it in?", "Image তৈরি করতে একটি ব্যক্তিগত Package-এর Token লাগবে। সেটি কীভাবে দেবেন?"],
      a: ["With a secret mount. I start the build with `--secret id=npmrc,src=…`, and in the `Dockerfile` only one `RUN` step asks for it with `--mount=type=secret`. The file exists while this step runs and never becomes part of a layer. With `ARG`, the token would appear in `docker history`, and with `ENV` it would stay in the image.", "Secret Mount দিয়ে। Build চালাই `--secret id=npmrc,src=…` লিখে, আর `Dockerfile`-এ মাত্র একটি `RUN` ধাপ `--mount=type=secret` দিয়ে সেটি চায়। ধাপটি চলার সময় ফাইলটি থাকে, কোনো স্তরের অংশ হয় না। `ARG` দিলে Token দেখা যেত `docker history`-তে, আর `ENV` দিলে তা Image-এই থেকে যেত।"],
    },
    {
      q: ["What is the difference between layer caching and a cache mount?", "Layer Caching আর Cache Mount-এর পার্থক্য কী?"],
      a: ["Layer caching is all or nothing. If the files of a step haven't changed, Docker skips it. If they have, the whole step runs again. A cache mount helps in the second case: the step runs, but it finds the downloads from last time. The build must also work with an empty cache, because a new machine starts without one.", "Layer Caching-এ হয় পুরোটা, নয় কিছুই না। ধাপের ফাইল না বদলালে Docker ধাপটি বাদ দেয়, বদলালে পুরো ধাপ আবার চলে। দ্বিতীয় ক্ষেত্রে সাহায্য করে Cache Mount: ধাপটি চলে, তবে আগেরবারের ডাউনলোডগুলো হাতের কাছেই পায়। Cache ফাঁকা থাকলেও Build সফল হতে হবে, কারণ নতুন কম্পিউটারে তা থাকে না।"],
    },
  ],
  "multi-platform-images": [
    {
      q: ["How can `docker pull node:24-alpine` give a Mac and a server different images?", "`docker pull node:24-alpine` চালালে Mac ও সার্ভার আলাদা Image পায় কীভাবে?"],
      a: ["The name doesn't lead to one image, but to a manifest list. This list has an entry for each platform, such as `linux/amd64` and `linux/arm64`, with a digest that points to the right version. Docker compares it with the computer and downloads only the version that fits. I can see the list with `docker buildx imagetools inspect`.", "নামটি একটি Image-এ নয়, একটি Manifest List-এ নিয়ে যায়। সেখানে `linux/amd64` ও `linux/arm64`-এর মতো প্রতিটি Platform-এর জন্য একটি করে তথ্য থাকে, আর তার Digest ঠিক সংস্করণটি দেখিয়ে দেয়। Docker কম্পিউটারের সঙ্গে মিলিয়ে শুধু উপযুক্ত সংস্করণটি নামায়। `docker buildx imagetools inspect` দিয়ে তালিকাটি দেখা যায়।"],
    },
    {
      q: ["A build for two platforms is very slow. How can you speed it up?", "দুটি Platform-এর জন্য Image তৈরি করতে খুব বেশি সময় লাগছে। কীভাবে কমাবেন?"],
      a: ["The slow part is usually the emulation with QEMU. If the result of the first stage fits every processor, such as plain JavaScript, I write `FROM --platform=$BUILDPLATFORM` there. Then this stage runs on the real processor. For compiled packages, I need cross-compilation, or one build computer for each processor type.", "বেশির ভাগ সময় ধীর অংশটি হলো QEMU দিয়ে নকল করা। প্রথম পর্যায়ের ফলাফল সব প্রসেসরে চললে, যেমন শুধু JavaScript হলে, সেখানে লিখি `FROM --platform=$BUILDPLATFORM`। তখন ওই পর্যায় সত্যিকারের প্রসেসরেই চলে। Compile করা Package থাকলে লাগে Cross-compilation, অথবা প্রতিটি প্রসেসরের জন্য আলাদা একটি কম্পিউটার।"],
    },
  ],
};
