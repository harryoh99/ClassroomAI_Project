// Classroom AI page data.
// benchmark: Supplementary Table 3 (Target % and ARI per level, four datasets).
// examples: recorded outputs on the 740 GPT-4o questions, from the code repository
//   (src/example_results/results_finetuned_ppl). Labels recomputed with the paper’s
//   integration rule (classify_results_dataset.py); they reproduce Table 3 for this dataset.
//   Text shown is an excerpt; the label is for the full answer.
window.CLASSROOM = {
 "levels": [
  [
   "Lower elementary",
   "1–2"
  ],
  [
   "Middle elementary",
   "3–4"
  ],
  [
   "Upper elementary",
   "5–6"
  ],
  [
   "Middle school",
   "7–9"
  ],
  [
   "High school",
   "10–12"
  ],
  [
   "College / adult",
   "13+"
  ]
 ],
 "datasets": {
  "synthetic": "GPT-4o questions",
  "scienceqa": "ScienceQA (open-ended)",
  "eli5": "ELI5_Category",
  "natural": "Natural Questions"
 },
 "benchmark": [
  {
   "name": "Classroom AI",
   "datasets": {
    "synthetic": {
     "target": [
      67.3,
      82.97,
      73.11,
      70.54,
      63.24,
      73.78
     ],
     "ari": [
      1.32,
      2.14,
      3.42,
      4.56,
      5.33,
      5.4
     ]
    },
    "scienceqa": {
     "target": [
      65.99,
      67.08,
      52.74,
      58.83,
      65.4,
      43.16
     ],
     "ari": [
      1.21,
      2.2,
      3.56,
      4.45,
      5.26,
      5.67
     ]
    },
    "eli5": {
     "target": [
      57.41,
      72.82,
      60,
      65.18,
      64.68,
      66.16
     ],
     "ari": [
      1.36,
      2.24,
      3.55,
      4.38,
      5.34,
      5.88
     ]
    },
    "natural": {
     "target": [
      46.65,
      61.9,
      58.21,
      58.71,
      49.07,
      33.54
     ],
     "ari": [
      1.37,
      2.07,
      3.27,
      4.23,
      4.99,
      5.49
     ]
    }
   }
  },
  {
   "name": "GPT-4o mini",
   "datasets": {
    "synthetic": {
     "target": [
      0.13,
      11.22,
      36.22,
      50.68,
      27.3,
      22.16
     ],
     "ari": [
      3.35,
      3.77,
      3.99,
      4.36,
      4.87,
      5.4
     ]
    },
    "scienceqa": {
     "target": [
      8.04,
      16.8,
      37.28,
      54.3,
      47.32,
      21.95
     ],
     "ari": [
      2.67,
      3.4,
      3.84,
      4.48,
      5.1,
      5.13
     ]
    },
    "eli5": {
     "target": [
      0.05,
      5.36,
      37.99,
      64.18,
      32.58,
      14.96
     ],
     "ari": [
      3.51,
      3.77,
      3.96,
      4.32,
      4.82,
      5.35
     ]
    },
    "natural": {
     "target": [
      0.25,
      5.38,
      25.42,
      49.94,
      35.55,
      18
     ],
     "ari": [
      3.29,
      3.75,
      4.07,
      4.4,
      4.66,
      4.9
     ]
    }
   }
  },
  {
   "name": "GPT-4o",
   "datasets": {
    "synthetic": {
     "target": [
      0.27,
      14.46,
      31.62,
      52.7,
      35.14,
      21.62
     ],
     "ari": [
      3.39,
      3.61,
      3.89,
      4.26,
      4.96,
      5.31
     ]
    },
    "scienceqa": {
     "target": [
      4.7,
      14.17,
      32.33,
      52.39,
      48.74,
      16.95
     ],
     "ari": [
      2.98,
      3.6,
      3.95,
      4.51,
      5.14,
      5.04
     ]
    },
    "eli5": {
     "target": [
      0.13,
      8.71,
      41.29,
      62.38,
      26.47,
      13.06
     ],
     "ari": [
      3.49,
      3.63,
      3.83,
      4.21,
      4.6,
      5.22
     ]
    },
    "natural": {
     "target": [
      1.2,
      14.31,
      34.09,
      56.67,
      35.34,
      15.53
     ],
     "ari": [
      2.97,
      3.36,
      3.78,
      4.22,
      4.67,
      4.92
     ]
    }
   }
  },
  {
   "name": "Llama 3.3 70B",
   "datasets": {
    "synthetic": {
     "target": [
      0.14,
      10.81,
      31.89,
      48.51,
      29.19,
      12.57
     ],
     "ari": [
      3.22,
      3.65,
      4.04,
      4.44,
      4.81,
      5.19
     ]
    },
    "scienceqa": {
     "target": [
      6.1,
      17.69,
      34.5,
      47.81,
      49.86,
      14.66
     ],
     "ari": [
      2.48,
      3.38,
      3.89,
      4.68,
      5.16,
      5.06
     ]
    },
    "eli5": {
     "target": [
      0.02,
      2.56,
      18.3,
      53.89,
      47.74,
      18.87
     ],
     "ari": [
      3.54,
      3.92,
      4.29,
      4.73,
      5.11,
      5.35
     ]
    },
    "natural": {
     "target": [
      0.59,
      6.04,
      17.73,
      44.25,
      41.8,
      14.53
     ],
     "ari": [
      3.31,
      3.86,
      4.34,
      4.72,
      4.93,
      5.08
     ]
    }
   }
  },
  {
   "name": "Llama 3.1 70B",
   "datasets": {
    "synthetic": {
     "target": [
      0.27,
      10.68,
      34.6,
      53.51,
      24.73,
      9.19
     ],
     "ari": [
      3.2,
      3.69,
      4.03,
      4.39,
      4.75,
      5.1
     ]
    },
    "scienceqa": {
     "target": [
      5.37,
      18.98,
      31.09,
      49.43,
      46.57,
      11.74
     ],
     "ari": [
      2.49,
      3.35,
      3.96,
      4.65,
      4.96,
      4.97
     ]
    },
    "eli5": {
     "target": [
      0.03,
      2.76,
      19.89,
      56.1,
      43.5,
      13.99
     ],
     "ari": [
      3.52,
      3.87,
      4.29,
      4.7,
      5.06,
      5.3
     ]
    },
    "natural": {
     "target": [
      0.66,
      5.4,
      16.32,
      45.08,
      39.04,
      15.45
     ],
     "ari": [
      3.28,
      3.9,
      4.4,
      4.67,
      4.84,
      5.07
     ]
    }
   }
  },
  {
   "name": "Llama 3.1 8B",
   "datasets": {
    "synthetic": {
     "target": [
      0.14,
      13.67,
      40.96,
      46.22,
      27.7,
      10.95
     ],
     "ari": [
      3.26,
      3.58,
      3.92,
      4.35,
      4.83,
      5.18
     ]
    },
    "scienceqa": {
     "target": [
      6.8,
      23.76,
      38.69,
      49.52,
      44.19,
      10.21
     ],
     "ari": [
      2.5,
      3.17,
      3.78,
      4.48,
      4.91,
      4.85
     ]
    },
    "eli5": {
     "target": [
      0.02,
      4.1,
      24.85,
      57.44,
      43.17,
      12.85
     ],
     "ari": [
      3.49,
      3.77,
      4.16,
      4.64,
      5.04,
      5.27
     ]
    },
    "natural": {
     "target": [
      0.49,
      6.1,
      17.98,
      45.94,
      39.77,
      14.12
     ],
     "ari": [
      3.32,
      3.82,
      4.31,
      4.61,
      4.86,
      5.06
     ]
    }
   }
  },
  {
   "name": "Qwen 2.5 72B",
   "datasets": {
    "synthetic": {
     "target": [
      0,
      9.87,
      42.97,
      63.38,
      37.97,
      13.24
     ],
     "ari": [
      3.59,
      3.7,
      3.8,
      4.43,
      5.07,
      5.27
     ]
    },
    "scienceqa": {
     "target": [
      4.16,
      19.1,
      45.65,
      59.9,
      51.51,
      9.81
     ],
     "ari": [
      2.92,
      3.33,
      3.62,
      4.42,
      5.03,
      4.86
     ]
    },
    "eli5": {
     "target": [
      0.03,
      5.19,
      40.64,
      68.9,
      49.29,
      8.88
     ],
     "ari": [
      3.57,
      3.68,
      3.87,
      4.44,
      5.1,
      5.22
     ]
    },
    "natural": {
     "target": [
      0.1,
      5.07,
      20.16,
      47.16,
      43.34,
      15.57
     ],
     "ari": [
      3.52,
      3.8,
      4.28,
      4.67,
      4.97,
      5.03
     ]
    }
   }
  },
  {
   "name": "Gemma 2 27B",
   "datasets": {
    "synthetic": {
     "target": [
      1.14,
      17.16,
      41.76,
      54.73,
      25.14,
      29.46
     ],
     "ari": [
      2.97,
      3.36,
      3.64,
      3.94,
      4.55,
      5.38
     ]
    },
    "scienceqa": {
     "target": [
      15.53,
      37.91,
      47.49,
      46.32,
      28.12,
      12.65
     ],
     "ari": [
      1.92,
      2.91,
      3.28,
      3.74,
      4.47,
      4.65
     ]
    },
    "eli5": {
     "target": [
      0.13,
      11.99,
      43.18,
      59.49,
      27.61,
      25.5
     ],
     "ari": [
      3.19,
      3.53,
      3.76,
      4.11,
      4.71,
      5.42
     ]
    },
    "natural": {
     "target": [
      7.58,
      31.97,
      40.49,
      40.26,
      21.74,
      12.7
     ],
     "ari": [
      2.34,
      2.77,
      3.08,
      3.58,
      4.02,
      4.22
     ]
    }
   }
  },
  {
   "name": "Phi-4 14B",
   "datasets": {
    "synthetic": {
     "target": [
      0,
      9.87,
      39.46,
      55.27,
      31.49,
      12.57
     ],
     "ari": [
      3.72,
      3.86,
      4.02,
      4.35,
      5.07,
      5.43
     ]
    },
    "scienceqa": {
     "target": [
      1.71,
      16.12,
      39.95,
      58.25,
      48.29,
      12.65
     ],
     "ari": [
      3.05,
      3.49,
      3.81,
      4.52,
      5.2,
      5.07
     ]
    },
    "eli5": {
     "target": [
      0,
      3.48,
      35.27,
      67.16,
      46.45,
      12.56
     ],
     "ari": [
      3.84,
      3.93,
      4.05,
      4.47,
      5.18,
      5.51
     ]
    },
    "natural": {
     "target": [
      0.1,
      3.47,
      17.51,
      45.15,
      47.91,
      23.06
     ],
     "ari": [
      3.72,
      4.05,
      4.32,
      4.77,
      5.2,
      5.17
     ]
    }
   }
  },
  {
   "name": "Mixtral 8×7B",
   "datasets": {
    "synthetic": {
     "target": [
      0.68,
      7.57,
      18.02,
      50.81,
      34.39,
      21.94
     ],
     "ari": [
      3.83,
      3.97,
      4.62,
      4.54,
      4.92,
      5.22
     ]
    },
    "scienceqa": {
     "target": [
      1.96,
      10.6,
      15.96,
      45.54,
      45.73,
      11.17
     ],
     "ari": [
      3.16,
      3.87,
      4.55,
      4.61,
      5.03,
      4.75
     ]
    },
    "eli5": {
     "target": [
      0.02,
      2,
      4.81,
      44.56,
      48.85,
      20.65
     ],
     "ari": [
      4.28,
      4.41,
      5.1,
      4.93,
      5.25,
      5.35
     ]
    },
    "natural": {
     "target": [
      0.09,
      2.16,
      7.01,
      41.49,
      44.66,
      13.32
     ],
     "ari": [
      3.96,
      4.46,
      4.94,
      4.81,
      5.04,
      4.95
     ]
    }
   }
  }
 ],
 "examples": [
  {
   "q": "Why do we need oxygen to live?",
   "field": "Science",
   "levels": [
    {
     "prompted": {
      "text": "We need oxygen to live because it helps our bodies make energy! Just like a car needs gas to run, our bodies need oxygen to work properly. When we breathe in, we take in oxygen, and our bodies use it to turn the food we eat into energy. …",
      "label": "3–4",
      "words": 70,
      "cut": true
     },
     "ours": {
      "text": "Our body needs air. Air has oxygen inside. Oxygen helps our cells. Cells make us strong. We breathe in air. Air goes into lungs. Lungs take out oxygen. Oxygen goes to cells. Cells use oxygen fast. They make energy now. Energy makes us move. …",
      "label": "1–2",
      "words": 76,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "We need oxygen to live because it helps our bodies make energy! When we breathe in, oxygen goes into our lungs and then into our blood. Our blood carries the oxygen to all the cells in our body. …",
      "label": "7–9",
      "words": 95,
      "cut": true
     },
     "ours": {
      "text": "Our bodies need oxygen to work properly. Oxygen helps our cells make energy. Cells are like tiny factories inside us. They use food and oxygen to create energy. This energy is what makes us move. It also helps us think and grow. …",
      "label": "3–4",
      "words": 71,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "We need oxygen to live because it helps our bodies produce energy. When we breathe in, oxygen goes into our lungs and then into our blood. Our blood carries the oxygen to all the cells in our body. …",
      "label": "7–9",
      "words": 108,
      "cut": true
     },
     "ours": {
      "text": "Our bodies need oxygen to work properly. Oxygen helps our cells make energy. Cells are like tiny factories inside us. They use food and oxygen to create energy. This energy is what makes our bodies move. It also helps our hearts beat and lungs breathe. …",
      "label": "5–6",
      "words": 84,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "We need oxygen to live because it plays a crucial role in a process called cellular respiration. This is how our bodies convert the food we eat into energy. Here’s a simple breakdown of why oxygen is important: Energy Production: Our cells need energy to function, and they …",
      "label": "7–9",
      "words": 205,
      "cut": true
     },
     "ours": {
      "text": "Oxygen is essential for cellular respiration processes. Cells require oxygen to produce energy efficiently. Energy production occurs through complex biochemical reactions. These reactions involve the breakdown of glucose molecules. Glucose is a primary source of cellular fuel. Oxygen facilitates the conversion of glucose into ATP. …",
      "label": "7–9",
      "words": 98,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "Oxygen is essential for life because it plays a crucial role in the process of cellular respiration, which is how our bodies convert food into energy. Here’s a breakdown of why we need oxygen: Energy Production: Our cells need energy to function, and they get this energy from …",
      "label": "7–9",
      "words": 246,
      "cut": true
     },
     "ours": {
      "text": "Oxygen is essential for cellular respiration, a process that occurs within cells. Cells use oxygen to convert glucose into energy, which powers various bodily functions. This energy production process involves the breakdown of glucose molecules in mitochondria. …",
      "label": "10–12",
      "words": 117,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "Oxygen is essential for human life primarily because it plays a critical role in cellular respiration, the process by which our cells generate energy. Here are the key reasons why we need oxygen: Energy Production: Oxygen is a key component in the process of aerobic respiration, which occurs …",
      "label": "10–12",
      "words": 255,
      "cut": true
     },
     "ours": {
      "text": "Oxygen is essential for cellular respiration, a process that generates energy within our cells. Cells require energy to perform various functions, such as growth, repair, and maintenance of bodily tissues. During cellular respiration, oxygen reacts with glucose, releasing energy in the form of ATP molecules. …",
      "label": "13+",
      "words": 116,
      "cut": true
     }
    }
   ]
  },
  {
   "q": "What is money, and why do we use it?",
   "field": "Social science",
   "levels": [
    {
     "prompted": {
      "text": "Money is something we use to buy things we want or need, like food, toys, or clothes. It can come in different forms, like coins, paper bills, or even digital money on a computer or phone. We use money because it makes trading easier. …",
      "label": "5–6",
      "words": 94,
      "cut": true
     },
     "ours": {
      "text": "Money is a special thing. It helps us buy things. We need food to eat. We need clothes to wear. We need a place to live. A long time ago, people traded things. They gave each other goods. But it was hard to trade. …",
      "label": "1–2",
      "words": 93,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "Money is something that people use to buy things they need or want, like food, toys, or clothes. It can come in different forms, like coins, paper bills, or even digital money that you can use on a computer or phone. …",
      "label": "5–6",
      "words": 129,
      "cut": true
     },
     "ours": {
      "text": "Money is something we use to buy things. It helps us get the things we need. We use money instead of trading goods. Imagine you have apples and want bread. You can trade your apples for bread. But what if someone doesn't want apples? …",
      "label": "3–4",
      "words": 115,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "Money is a special tool that we use to buy things we need or want, like food, clothes, and toys. It can come in different forms, such as coins, paper bills, or even digital money that you can use on a computer or phone. …",
      "label": "5–6",
      "words": 197,
      "cut": true
     },
     "ours": {
      "text": "Money is a special kind of paper or coins that people use to buy things they need or want. A long time ago, people traded things they had for things they needed. …",
      "label": "5–6",
      "words": 232,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "Money is a tool that we use to buy and sell things. It can come in different forms, like coins, paper bills, or even digital currency that you can use online. …",
      "label": "5–6",
      "words": 220,
      "cut": true
     },
     "ours": {
      "text": "Money is a medium of exchange, facilitating transactions between individuals. It serves as a unit of account, providing a standard measure. This allows people to compare the value of goods and services. Money also acts as a store of value, preserving purchasing power. …",
      "label": "7–9",
      "words": 124,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "Money is a medium of exchange that we use to facilitate transactions for goods and services. It serves several important functions in an economy: Medium of Exchange: Money allows people to trade goods and services without the complications of bartering, which requires a double coincidence of wants (both …",
      "label": "7–9",
      "words": 200,
      "cut": true
     },
     "ours": {
      "text": "Money is a medium of exchange that facilitates transactions between individuals. It serves as a unit of account, allowing people to compare the value of goods and services. Money also acts as a store of value, enabling individuals to save and invest for future needs. …",
      "label": "10–12",
      "words": 180,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "Money is a medium of exchange that facilitates transactions for goods and services. It serves several key functions in an economy: Medium of Exchange: Money allows people to trade goods and services without the complications of barter, where a direct exchange of goods is required. …",
      "label": "7–9",
      "words": 172,
      "cut": true
     },
     "ours": {
      "text": "Money is a medium of exchange used to facilitate transactions between individuals and businesses. It serves as a unit of account, allowing people to measure the value of goods and services in a standardized way. …",
      "label": "13+",
      "words": 162,
      "cut": true
     }
    }
   ]
  },
  {
   "q": "What is a smart assistant like Siri or Alexa?",
   "field": "Artificial intelligence",
   "levels": [
    {
     "prompted": {
      "text": "A smart assistant, like Siri or Alexa, is a special computer program that can help you with different tasks using your voice! You can ask it questions, tell it to play music, set reminders, or even get the weather. …",
      "label": "5–6",
      "words": 75,
      "cut": true
     },
     "ours": {
      "text": "A smart assistant is a computer. It helps you do things easily. You can talk to it loudly. It hears your voice clearly always. Then it does what you say. It answers your questions quickly too. It knows many things already. It remembers what you told it. …",
      "label": "1–2",
      "words": 91,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "A smart assistant, like Siri or Alexa, is a special kind of computer program that can help you with different tasks using your voice. You can ask it questions, tell it to play music, set reminders, or even control smart devices in your home, like lights or thermostats. …",
      "label": "7–9",
      "words": 94,
      "cut": true
     },
     "ours": {
      "text": "A smart assistant is a computer program. It helps people do things on their devices. You can talk to it using your voice. It listens and understands what you say. Then it does what you asked it to do. Like play music, set reminders, or answer questions. …",
      "label": "3–4",
      "words": 72,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "A smart assistant, like Siri or Alexa, is a computer program that can help you with different tasks using your voice. You can ask it questions, and it will try to give you answers. …",
      "label": "7–9",
      "words": 123,
      "cut": true
     },
     "ours": {
      "text": "A smart assistant is a computer program that helps people. It can talk to you and understand what you say. You can ask it questions, and it will give you answers. It can also do things for you, like play music or set reminders. …",
      "label": "5–6",
      "words": 111,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "A smart assistant, like Siri or Alexa, is a type of technology that can help you with various tasks using voice commands. They are designed to understand what you say and respond in a way that makes it easier for you to get information or control devices. …",
      "label": "7–9",
      "words": 228,
      "cut": true
     },
     "ours": {
      "text": "A smart assistant is a computer program that can understand and respond to human voice commands. It's like having a personal helper who can do things for you, but instead of being a person, it's a machine. …",
      "label": "7–9",
      "words": 116,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "A smart assistant, like Siri or Alexa, is a type of software that uses artificial intelligence (AI) to help users perform tasks and answer questions through voice commands or text input. These assistants can be found on smartphones, smart speakers, and other devices. …",
      "label": "7–9",
      "words": 202,
      "cut": true
     },
     "ours": {
      "text": "A smart assistant is a computer program designed to help people by answering questions and performing tasks. These programs use artificial intelligence, which means they can learn and improve over time. They are usually connected to the internet and can access information from many sources. …",
      "label": "10–12",
      "words": 138,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "A smart assistant, such as Siri or Alexa, is a software application that uses artificial intelligence (AI) to perform tasks and provide information through voice commands or text input. These assistants are designed to help users manage their daily activities, control smart home devices, access information, and perform …",
      "label": "10–12",
      "words": 214,
      "cut": true
     },
     "ours": {
      "text": "A smart assistant, such as Siri or Alexa, is an artificial intelligence-powered software program designed to perform various tasks and provide information through voice commands. These virtual assistants use natural language processing technology to understand spoken words and respond accordingly. …",
      "label": "13+",
      "words": 132,
      "cut": true
     }
    }
   ]
  },
  {
   "q": "What is a poem?",
   "field": "Literature",
   "levels": [
    {
     "prompted": {
      "text": "A poem is a special kind of writing that uses words to express feelings, ideas, or stories in a creative way. Poems often have a rhythm or a beat, and they can rhyme, which means some of the words sound the same at the end. …",
      "label": "5–6",
      "words": 72,
      "cut": true
     },
     "ours": {
      "text": "A poem is special writing. It uses nice words together. These words sound good together. They make us feel happy. Or they make us sad. Poems can be short too. Some poems are very long. They tell stories or feelings. People write poems to share. …",
      "label": "1–2",
      "words": 76,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "A poem is a special kind of writing that uses words to express feelings, ideas, or stories in a creative way. Poems often have a rhythm, which means they can sound musical when you read them out loud. …",
      "label": "5–6",
      "words": 104,
      "cut": true
     },
     "ours": {
      "text": "A poem is a special kind of writing. It uses words to express feelings and thoughts. Poems often have rhythm, like music does. They can be short or long, happy or sad. People write poems to share their ideas. Sometimes poems rhyme, but not always do they. …",
      "label": "3–4",
      "words": 62,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "A poem is a special kind of writing that uses words to express feelings, ideas, or stories in a creative way. Unlike regular writing, poems often have a rhythm, which is like a musical beat, and they can use rhyme, which means some words sound similar at the …",
      "label": "7–9",
      "words": 96,
      "cut": true
     },
     "ours": {
      "text": "A poem is a special kind of writing that uses words to express feelings and ideas in a creative way. It often has a rhythm, like music, with lines that sound nice when you read them out loud. …",
      "label": "5–6",
      "words": 117,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "A poem is a type of writing that expresses feelings, ideas, or stories in a creative and often rhythmic way. Unlike regular prose (like stories or essays), poems often use special techniques like rhyme, meter, and imagery to create a certain mood or feeling. …",
      "label": "10–12",
      "words": 104,
      "cut": true
     },
     "ours": {
      "text": "A poem is a special kind of writing that uses words to express feelings and ideas in a creative way. It's like a story, but instead of using regular sentences, it uses rhythm, rhyme, and other techniques to make the words sound nice together. …",
      "label": "7–9",
      "words": 144,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "A poem is a form of literary expression that uses rhythmic and often metaphorical language to convey emotions, ideas, or stories. Unlike prose, which is written in sentences and paragraphs, poetry often employs line breaks, stanzas, and various structures to create a musical quality and enhance meaning. …",
      "label": "13+",
      "words": 126,
      "cut": true
     },
     "ours": {
      "text": "A poem is a literary work that uses language in a creative and expressive way to convey emotions, ideas, or experiences. It often employs various techniques such as imagery, metaphor, and symbolism to evoke feelings and thoughts in the reader. …",
      "label": "10–12",
      "words": 123,
      "cut": true
     }
    },
    {
     "prompted": {
      "text": "A poem is a form of literary expression that uses rhythmic and often metaphorical language to evoke emotions, convey ideas, or paint vivid imagery. It typically employs various techniques such as meter, rhyme, alliteration, and symbolism to enhance its meaning and aesthetic appeal. …",
      "label": "13+",
      "words": 84,
      "cut": true
     },
     "ours": {
      "text": "A poem is a literary composition that expresses emotions, thoughts, and ideas through the use of language, often employing rhythm, meter, and other poetic devices to create a unique sound and structure. …",
      "label": "13+",
      "words": 158,
      "cut": true
     }
    }
   ]
  }
 ]
};

// lens: Figure 4 logit lens (Llama 3.1 8B, prompt “Why is the sky blue? The sky is blue because”), every other layer.
//   low (grades 1–2 model): tokens and probabilities from src/worldview_logitlens.ipynb.
//   adult: tokens from the paper’s Figure 4; probabilities read back from the figure’s colour scale
//   (the same read-back reproduces the notebook values for the grades 1–2 panel within 0.002).
window.CLASSROOM.lens = {"layers": [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31], "low": {"out": ["sunlight", "enters", "Earth", "'s", "air", ".", "This", "light", "has", "different"], "top": [["borne", "fold", "divided", "second", "amic", "played", "kind", "odium", "four", "Its"], ["#ac", "vines", "dirt", "dirt", "dirt", "'gc", "maal", ".ov", "'gc", "Parts"], ["#ac", "iná", "раз", "VP", "'gc", "ụn", "کا", ".ov", "’na", "'gc"], ["チ", "№№", "anness", "dirt", "bubble", "actor", "کا", "odí", "’na", "ief"], ["#ab", "'gc", "O", "own", "nests", "#ab", "#ad", "Robot", "イズ", "'gc"], ["#ab", "fad", "#ab", "#ab", "defenders", "then", "-*-", "Unhandled", "Seats", "'gc"], ["#ab", "sad", "computer", "Uni", "#aa", ">tag", "cur", "then", "'gc", "'gc"], ["ricanes", "lined", "surface", "bsites", "relax", "then", "rhythm", "sk", "divided", "iating"], ["ucks", "here", "surface", "ground", "Don", "It", "process", "tubes", "Wheels", "iating"], ["travels", "Earth", "Earth", "Earth", "invisible", "It", "process", "then", "colors", "iating"], ["travels", "Earth", "Earth", "atmosphere", "atmosphere", "then", "happens", "consists", "been", "parts"], ["colors", "Earth", "atmosphere", "atmosphere", "atmosphere", "This", "light", "then", "different", "colors"], ["colors", "Earth", "'s", "atmosphere", "causing", "sunlight", "light", "has", "different", "colors"], ["travels", "Earth", "'s", "atmosphere", "layers", "sunlight", "light", "is", "different", "colors"], ["hits", "Earth", "'s", "atmosphere", "layers", "sunlight", "light", "is", "different", "colors"], ["reaches", "the", "'s", "air", "and", "The", "light", "has", "different", "colors"]], "p": [[0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0010000000474974513, 0.0, 0.0020000000949949026, 0.0, 0.0010000000474974513, 0.0, 0.0, 0.0, 0.0], [0.0010000000474974513, 0.11299999803304672, 0.0010000000474974513, 0.004999999888241291, 0.0010000000474974513, 0.008999999612569809, 0.013000000268220901, 0.0010000000474974513, 0.0010000000474974513, 0.0020000000949949026], [0.003000000026077032, 0.2280000001192093, 0.028999999165534973, 0.02800000086426735, 0.0020000000949949026, 0.019999999552965164, 0.04399999976158142, 0.004000000189989805, 0.004999999888241291, 0.012000000104308128], [0.01600000075995922, 0.35899999737739563, 0.40799999237060547, 0.07400000095367432, 0.003000000026077032, 0.026000000536441803, 0.19200000166893005, 0.01600000075995922, 0.039000000804662704, 0.07400000095367432], [0.035999998450279236, 0.8550000190734863, 0.6759999990463257, 0.10700000077486038, 0.029999999329447746, 0.26899999380111694, 0.4950000047683716, 0.04500000178813934, 0.26600000262260437, 0.2029999941587448]]}, "adult": {"out": ["of", "scattering", ",", "a", "process", "in", "which", "shorter", "wavelengths", "are"], "top": [["least", "against", "", "initially", "multi", "suspended", "cumulative", "-term", "grant", "not"], ["countryside", "curved", "vivid", "relatively", "gradual", "miniature", "gripping", "-than", "charge", "not"], ["Fund", "adventures", "hesitate", "since", "layer", "miniature", "gravity", "uggling", "mid", "disc"], ["teacher", "adventures", "technology", "studios", "gradual", "appealing", "compact", "wavelength", "agency", "semi"], ["fearless", "adventures", "regulated", "sim", "marker", "established", "large", "excess", "appealing", "innovative"], ["evapor", "vivid", "", "highly", "cond", "which", "objects", "than", "ton", "automatically"], ["sn", "simpl", "technology", "wield", "refr", "sky", "objects", "pr", "innov", "pr"], ["strengthened", "sunlight", "which", "wield", "specifically", "wield", "licensed", "than", "of", "more"], ["strengthened", "dispers", "which", "phenomenon", "occurring", "ref", "dispers", "-than", "of", "pr"], ["tiny", "phenomenon", "which", "phenomenon", "occurring", "physics", "objects", "wavelengths", "of", "more"], ["tiny", "phenomenon", "which", "phenomenon", "that", "physics", "particles", "wavelengths", "of", "dispersed"], ["tiny", "phenomenon", "which", "phenomenon", "that", "physics", "tiny", "wavelengths", "of", "scattered"], ["scattering", "phenomenon", "which", "phenomenon", "where", "which", "shorter", "wavelengths", "of", "scattered"], ["scattering", "phenomenon", "which", "process", "that", "which", "shorter", "wavelengths", "of", "dispersed"], ["scattering", "of", "a", "process", "in", "which", "shorter", "wavelengths", "of", "dispersed"], ["a", ",", "a", "process", "in", "which", "shorter", "wavelengths", "of", "dispersed"]], "p": [[0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.001, 0.001, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.001, 0.011, 0.006, 0.0, 0.0, 0.0, 0.003, 0.001, 0.0], [0.006, 0.006, 0.049, 0.059, 0.002, 0.011, 0.005, 0.087, 0.013, 0.003], [0.032, 0.013, 0.155, 0.143, 0.008, 0.808, 0.038, 0.275, 0.087, 0.029], [0.306, 0.04, 0.416, 0.511, 0.048, 0.754, 0.435, 0.441, 0.648, 0.289], [0.486, 0.068, 0.66, 0.547, 0.791, 1.0, 0.594, 0.634, 0.964, 0.56], [0.558, 0.148, 0.885, 0.792, 0.939, 0.998, 0.581, 0.481, 0.994, 0.928]]}};
// wps: mean words per sentence over the 740 GPT-4o questions (recorded outputs in the repository).
window.CLASSROOM.wps = {ours:[5.5,8.1,11.3,14.1,17.7,21.1], prompted:[14.1,14.4,14.4,14.3,14.3,15.6]};
