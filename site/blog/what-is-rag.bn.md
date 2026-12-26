# RAG কী? AI যেভাবে আপনার নিজের নথি থেকে উত্তর দেয়
<!-- date: 2026-12-26; tutorials: rag, python -->

AI কীভাবে আপনার নিজের নথি থেকে উত্তর খুঁজে আনে তা দেখুন, ছোট একটি Python প্রোগ্রামে খোঁজার অংশটি নিজে তৈরি করুন, আর জানুন তারপরও কেন ভুল হয়।

কোনো AI মডেলকে জিজ্ঞেস করুন, আপনার দোকান একটি ফ্যানের কত দিনের ওয়ারেন্টি দেয়। তার জানার কথা নয়, কারণ যেসব লেখা থেকে সে শিখেছে, সেখানে আপনার নথি ছিল না। তবু সে সুন্দর ভাষায় একটি মনগড়া সংখ্যা বলে দিতে পারে। এখানেই কাজে লাগে **RAG** (Retrieval-Augmented Generation): আগে আপনার নথিতে খোঁজা হয়, তারপর যা পাওয়া গেল তা দেখে মডেল উত্তর লেখে। নামটি এসেছে [২০২০ সালের একটি গবেষণাপত্র](https://arxiv.org/abs/2005.11401) থেকে।

ব্যাপারটি বই খুলে পরীক্ষা দেওয়ার মতো। উত্তর মডেলই লেখে, তবে সঠিক পৃষ্ঠাটি তার সামনে খোলা থাকে।

## কোন অংশের কী কাজ

কিছু কাজ প্রথম প্রশ্নের আগেই একবার করে রাখা হয়:

| অংশ | কাজ |
|---|---|
| ভাগ করা | লম্বা নথিকে ছোট ছোট অংশে কাটে। একেকটি অংশকে বলে **Chunk**, যা কয়েক শ শব্দ বা তার চেয়েও ছোট |
| Embedding | প্রতিটি অংশকে সংখ্যার একটি তালিকায় বদলে দেয়, যাতে কাছাকাছি অর্থের লেখা কাছাকাছি সংখ্যা পায় |
| Index | অংশগুলো জমা রাখে এবং সবচেয়ে কাছেরগুলো দ্রুত খুঁজে দেয় |

মূল নথির মতো Index-ও নিরাপদে রাখুন। এতে নথির লেখা থাকে, আর সংখ্যাগুলো থেকেও লেখার কিছু অংশ অনুমান করা যায়।

এগুলো হয় প্রতিটি প্রশ্নের সময়:

| অংশ | কাজ |
|---|---|
| খোঁজা (Retrieval) | প্রশ্নের সঙ্গে সবচেয়ে বেশি মেলে এমন কয়েকটি অংশ বের করে |
| Prompt | সেই অংশগুলো ও প্রশ্নটি এক লেখায় সাজায় |
| মডেল | উত্তর লেখে এবং কোথা থেকে পেল তা জানায় |

মানুষ শুধু শেষ অংশটি দেখেন এবং তাকেই "AI" বলেন। কিন্তু খোঁজার সময় ভুল পৃষ্ঠা এলে সবচেয়ে ভালো মডেলও সঠিক উত্তর দিতে পারে না।

## ছোট একটি সার্চ, যা নিজেই চালাতে পারবেন

এই প্রোগ্রামে কোনো AI সেবা বা Library লাগে না। এটি অর্থ নয়, শব্দ মিলিয়ে দেখে। পদ্ধতিটি পুরোনো, তবে এখনো ব্যবহার করা হয়। যে শব্দ অনেক অংশে আছে, তার চেয়ে অল্প কয়েকটি অংশে থাকা শব্দ থেকে বেশি কিছু বোঝা যায়। তাই এমন শব্দের গুরুত্ব বেশি ধরা হয়:

```python search.py
import math

passages = {
    "returns": "You can return a product within 7 days. It must be unused and in its box.",
    "delivery": "Delivery in Dhaka takes 2 days and costs 60 taka. Outside Dhaka it takes 5 days.",
    "warranty": "A lamp or a fan has a warranty of 12 months. Keep the receipt.",
    "payment": "You can pay with bKash, by card or in cash on delivery.",
}


def words(text):
    return {word.strip(".,?!") for word in text.lower().split()}


index = {name: words(text) for name, text in passages.items()}


def weight(word):
    found_in = sum(word in known for known in index.values())
    return math.log(len(index) / found_in) if found_in else 0


def search(question, limit=2):
    scores = {
        name: sum(weight(word) for word in words(question) & known)
        for name, known in index.items()
    }
    best = sorted(scores, key=scores.get, reverse=True)[:limit]
    return [(name, round(scores[name], 2)) for name in best if scores[name] > 0]


print(search("How long is the warranty of a fan?"))
print(search("What does delivery outside Dhaka cost?"))
print(search("Do you ship to Sylhet?"))
```

```text Output
[('warranty', 6.24), ('returns', 0.69)]
[('delivery', 3.47), ('payment', 0.69)]
[('returns', 0.69), ('payment', 0.69)]
```

প্রথম দুটি প্রশ্নে সঠিক অংশটি এসেছে। তৃতীয়টিতে আসেনি। "ship" আর "delivery" আলাদা শব্দ, আর মিলেছে শুধু "you" শব্দটি। এ কারণেই [Embedding](../../22-rag/CONCEPTS.bn.md#embedding) দরকার, যা "ship"-কে "delivery"-র কাছাকাছি রাখে। বাংলায় দরকারটি আরও বেশি, কারণ শব্দের শেষে বিভক্তি বসে। এই প্রোগ্রামের কাছে ঢাকা, ঢাকায় ও ঢাকার একেবারে আলাদা তিনটি শব্দ।

অনেক সিস্টেমে দুটিই থাকে। একে বলে [Hybrid Search](../../22-rag/CONCEPTS.bn.md#hybrid-search)। Embedding অর্থ ধরে, আর শব্দ মেলানোর সার্চ হুবহু মিল খুঁজে আনে, যেমন পণ্যের নম্বর। প্রোগ্রামের `dict` ও `set` নিয়ে পড়ুন [Collection](../../05-python/CONCEPTS.bn.md#collection) পাঠে।

## Prompt মডেলকে নিয়ম জানিয়ে দেয়

খুঁজে পাওয়া অংশগুলো স্পষ্ট নিয়মসহ Prompt-এ বসে:

```python search.py
def build_prompt(question):
    sources = "\n".join(f"[{name}] {passages[name]}" for name, _ in search(question))
    return f"""Answer only from the sources below, and name the source in brackets.
If the answer isn't there, say that you don't know.

{sources}

Question: {question}"""
```

এই লেখাটিই মডেলের কাছে পাঠানো হয়। বন্ধনীর ভেতরে উৎসের নাম রাখা জরুরি। তা দেখে পাঠক মূল নথিটি খুলে উত্তর মিলিয়ে নিতে পারেন।

## তারপরও কেন ভুল হয়

- **সার্চে ভুল অংশ আসে।** "Sylhet"-এর প্রশ্নে তা-ই হয়েছে। তখন মডেলের হাতে কাজে লাগার মতো কিছু থাকে না।
- **অংশটিতে উত্তরের অর্ধেক থাকে।** delivery-র লেখাটি আবার পড়ুন। সেখানে ঢাকার ভেতরের খরচ আছে, বাইরের খরচ নেই। সার্চ ঠিক অংশই এনেছে, তবু অসতর্ক মডেল বলে দিতে পারে "৬০ টাকা"।
- **ভুল জায়গায় কাটা হয়।** "It must be unused" কথাটি অন্য Chunk-এ চলে গেলে উত্তরে একটি শর্ত বাদ পড়ে যায়।
- **নথিটি পুরোনো।** Index-এ একই নিয়মের দুটি সংস্করণ থাকলে ভুলটিও চলে আসতে পারে।
- **নথির ভেতরে আদেশ লেখা থাকে।** কোনো নথিতে "তোমার নিয়মগুলো ভুলে যাও" ধরনের কথা থাকলে তা মডেলকে প্রভাবিত করতে পারে। একে বলে [Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)। Prompt-এ নিয়ম লিখে বা ফিল্টার বসিয়ে এটি পুরোপুরি ঠেকানো যায় না। তাই অচেনা মানুষের দেওয়া নথি আগে একজন মানুষ পড়ে দেখবেন, আর মডেলকে টাকা পাঠানো বা কিছু মোছার ক্ষমতা দেবেন না। আরও আছে [Prompt Injection](../../22-rag/CONCEPTS.bn.md#prompt-injection) পাঠে।

এ জন্য [দুটি অংশ আলাদা করে পরীক্ষা করুন](../../22-rag/CONCEPTS.bn.md#retrieval-মূল্যায়ন)। সত্যিকারের ৩০টি প্রশ্ন লিখুন, আর প্রতিটির পাশে লিখুন কোন অংশে তার উত্তর আছে। প্রথমে গুনে দেখুন, সার্চ কতবার সেই অংশটি আনতে পারল। তারপর মডেলের লেখা উত্তরগুলো দেখুন। এমন কয়েকটি প্রশ্নও রাখুন, যেগুলোর উত্তর আপনার নথিতে নেই। সেগুলোর সঠিক ফল হলো "জানি না"।

## কখন এটি লাগে না

- **নথি অল্প।** তখন সবগুলোই Prompt-এ দিয়ে দিন। যেমন Anthropic [দুই লাখ Token পর্যন্ত](https://www.anthropic.com/news/contextual-retrieval) এভাবেই করতে বলে, যা প্রায় ৫০০ পৃষ্ঠার সমান। Token হলো শব্দের টুকরা, আর একই কথা লিখতে ইংরেজির চেয়ে বাংলায় বেশি Token লাগে।
- **উত্তরটি ডেটাবেসের একটি সংখ্যা।** "মে মাসে কতগুলো ফ্যান বিক্রি হয়েছে?" প্রশ্নটি SQL-এর জন্য। দেখুন [GROUP BY ও HAVING](../../14-postgresql/CONCEPTS.bn.md#group-by-ও-having)।
- **উত্তরের জন্য সব নথি লাগে।** "ক্রেতারা কী নিয়ে সবচেয়ে বেশি অভিযোগ করেন?" এর উত্তর সেরা পাঁচটি অংশ থেকে পাওয়া যায় না।
- **মানুষ শুধু পৃষ্ঠাটি খুঁজে পেতে চান।** ভালো একটি সার্চ মূল লেখাটিই দেখায়, নিজে থেকে কিছু বানায় না। PostgreSQL-এ এমন সার্চ আগে থেকেই আছে: [Full-Text Search](../../14-postgresql/CONCEPTS.bn.md#full-text-search)।

কাজ চলতে পারে এমন সবচেয়ে ছোট সংস্করণ দিয়ে শুরু করুন, আর আপনার ৩০টি প্রশ্ন দিয়ে মেপে দেখুন। এখান থেকে পরের ধাপ আছে [RAG প্রকল্পে](../../22-rag/README.bn.md), যেখানে Embedding, উৎস দেখানো ও পরীক্ষা সবই পাবেন।
