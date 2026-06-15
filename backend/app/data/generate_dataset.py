import csv
import random
from tqdm import tqdm


# ==========================================
# TOTAL ROWS
# ==========================================

TOTAL_ROWS = 1000000


# ==========================================
# STATE POLITICAL ECOSYSTEM
# ==========================================

state_data = {

    # ======================================
    # ANDHRA PRADESH
    # ======================================

    "Andhra Pradesh": {

        "leaders": [

            ("N. Chandrababu Naidu",
             "Telugu Desam Party", 35),

            ("Y. S. Jagan Mohan Reddy",
             "Yuvajana Sramika Rythu Congress Party", 35),

            ("Pawan Kalyan",
             "Jana Sena Party", 25),

            ("Narendra Modi",
             "Bharatiya Janata Party", 10)
        ],

        "topics": [

            "Amaravati",
            "Polavaram",
            "Infrastructure",
            "Employment",
            "Welfare Schemes",
            "Roads"
        ],

        "hashtags": [

            "#APElections",
            "#TDP",
            "#YSRCP",
            "#Janasena",
            "#PawanKalyan",
            "#AndhraPolitics"
        ]
    },

    # ======================================
    # TELANGANA
    # ======================================

    "Telangana": {

        "leaders": [

            ("Revanth Reddy",
             "Indian National Congress", 35),

            ("K. Chandrashekar Rao",
             "Bharat Rashtra Samithi", 30),

            ("Narendra Modi",
             "Bharatiya Janata Party", 15)
        ],

        "topics": [

            "Hyderabad Development",
            "IT Jobs",
            "Metro",
            "Water Issues",
            "Employment"
        ],

        "hashtags": [

            "#Telangana",
            "#Hyderabad",
            "#BRS",
            "#Congress",
            "#HyderabadDevelopment"
        ]
    },

    # ======================================
    # TAMIL NADU
    # ======================================

    "Tamil Nadu": {

        "leaders": [

            ("M. K. Stalin",
             "Dravida Munnetra Kazhagam", 35),

            ("Vijay",
             "Tamilaga Vettri Kazhagam", 30),

            ("Edappadi K. Palaniswami",
             "All India Anna Dravida Munnetra Kazhagam", 20),

            ("K. Annamalai",
             "Bharatiya Janata Party", 12)
        ],

        "topics": [

            "Language Policy",
            "Education",
            "NEET",
            "Infrastructure",
            "Youth Politics",
            "Chennai Development"
        ],

        "hashtags": [

            "#TVK",
            "#DMK",
            "#TamilNaduPolitics",
            "#Vijay",
            "#Stalin"
        ]
    },

    # ======================================
    # KARNATAKA
    # ======================================

    "Karnataka": {

        "leaders": [

            ("Siddaramaiah",
             "Indian National Congress", 35),

            ("D. K. Shivakumar",
             "Indian National Congress", 25),

            ("B. Y. Vijayendra",
             "Bharatiya Janata Party", 18)
        ],

        "topics": [

            "Bengaluru Traffic",
            "IT Jobs",
            "Corruption",
            "Infrastructure",
            "Metro"
        ],

        "hashtags": [

            "#Karnataka",
            "#Bengaluru",
            "#Congress",
            "#BJP",
            "#ITJobs"
        ]
    },

    # ======================================
    # KERALA
    # ======================================

    "Kerala": {

        "leaders": [

            ("Pinarayi Vijayan",
             "Communist Party of India (Marxist)", 35),

            ("Rahul Gandhi",
             "Indian National Congress", 20)
        ],

        "topics": [

            "Education",
            "Healthcare",
            "Infrastructure",
            "Tourism"
        ],

        "hashtags": [

            "#Kerala",
            "#LDF",
            "#Congress",
            "#KeralaPolitics"
        ]
    },

    # ======================================
    # MAHARASHTRA
    # ======================================

    "Maharashtra": {

        "leaders": [

            ("Eknath Shinde",
             "Shiv Sena", 30),

            ("Uddhav Thackeray",
             "Shiv Sena UBT", 25),

            ("Sharad Pawar",
             "Nationalist Congress Party", 20),

            ("Narendra Modi",
             "Bharatiya Janata Party", 15)
        ],

        "topics": [

            "Farmer Issues",
            "Fuel Prices",
            "Infrastructure",
            "Employment",
            "Mumbai Development"
        ],

        "hashtags": [

            "#Maharashtra",
            "#Mumbai",
            "#ShivSena",
            "#NCP",
            "#Farmers"
        ]
    },

    # ======================================
    # DELHI
    # ======================================

    "Delhi": {

        "leaders": [

            ("Arvind Kejriwal",
             "Aam Aadmi Party", 35),

            ("Narendra Modi",
             "Bharatiya Janata Party", 20)
        ],

        "topics": [

            "Pollution",
            "Electricity",
            "Water",
            "Infrastructure"
        ],

        "hashtags": [

            "#Delhi",
            "#AAP",
            "#DelhiPolitics",
            "#Pollution"
        ]
    },

    # ======================================
    # UTTAR PRADESH
    # ======================================

    "Uttar Pradesh": {

        "leaders": [

            ("Yogi Adityanath",
             "Bharatiya Janata Party", 35),

            ("Narendra Modi",
             "Bharatiya Janata Party", 30),

            ("Akhilesh Yadav",
             "Samajwadi Party", 22),

            ("Rahul Gandhi",
             "Indian National Congress", 10)
        ],

        "topics": [

            "Development",
            "Roads",
            "Elections",
            "Employment",
            "Infrastructure"
        ],

        "hashtags": [

            "#UPPolitics",
            "#Yogi",
            "#BJP",
            "#SamajwadiParty",
            "#IndiaVotes"
        ]
    },

    # ======================================
    # WEST BENGAL
    # ======================================

    "West Bengal": {

        "leaders": [

            ("Mamata Banerjee",
             "All India Trinamool Congress", 35),

            ("Narendra Modi",
             "Bharatiya Janata Party", 18)
        ],

        "topics": [

            "Elections",
            "Development",
            "Employment",
            "Infrastructure"
        ],

        "hashtags": [

            "#WestBengal",
            "#TMC",
            "#BJP",
            "#Kolkata"
        ]
    },

    # ======================================
    # BIHAR
    # ======================================

    "Bihar": {

        "leaders": [

            ("Nitish Kumar",
             "Janata Dal United", 30),

            ("Tejashwi Yadav",
             "Rashtriya Janata Dal", 25),

            ("Narendra Modi",
             "Bharatiya Janata Party", 18)
        ],

        "topics": [

            "Employment",
            "Roads",
            "Infrastructure",
            "Education"
        ],

        "hashtags": [

            "#Bihar",
            "#JDU",
            "#RJD",
            "#BiharPolitics"
        ]
    }
}


# ==========================================
# EMOJIS
# ==========================================

emojis = [

    "🔥",
    "😒",
    "👀",
    "🚀",
    "😑",
    "🤦",
    "👍",
    "💯",
    "📢",
    "🗳️"
]


# ==========================================
# TWEET PATTERNS
# ==========================================

tweet_patterns = [

    "Huge support seen for {leader} rally today {emoji} {hashtag}",

    "People discussing {topic} heavily before elections {emoji} {hashtag}",

    "{leader} promises major development projects in {state} {emoji} {hashtag}",

    "Public reactions mixed after recent statements by {leader} {hashtag}",

    "Political atmosphere heating up again in {state} {emoji} {hashtag}",

    "{leader} gaining strong youth support recently {emoji} {hashtag}",

    "Opposition leaders criticizing government over {topic} {hashtag}",

    "Citizens demanding better governance in {state} {hashtag}",

    "Development projects still incomplete in several parts of {state} {hashtag}",

    "Fuel prices increasing again and public frustration growing {emoji} {hashtag}",

    "{leader} speech today created huge online discussions {emoji} {hashtag}"
]


# ==========================================
# CREATE CSV FILE
# ==========================================

csv_file = open(
    "election_tweets.csv",
    mode="w",
    newline="",
    encoding="utf-8"
)

writer = csv.writer(csv_file)


# ==========================================
# CSV HEADER
# ==========================================

writer.writerow([
    "tweet",
    "leader",
    "party",
    "state",
    "topic"
])


# ==========================================
# STATE LIST
# ==========================================

states = list(state_data.keys())


# ==========================================
# GENERATE DATASET
# ==========================================

for i in tqdm(range(TOTAL_ROWS)):

    # --------------------------------------
    # SELECT STATE
    # --------------------------------------

    state = random.choice(states)

    state_info = state_data[state]


    # --------------------------------------
    # SELECT LEADER
    # --------------------------------------

    selected_leader = random.choices(
        state_info["leaders"],
        weights=[x[2] for x in state_info["leaders"]],
        k=1
    )[0]

    leader = selected_leader[0]

    party = selected_leader[1]


    # --------------------------------------
    # SELECT TOPIC
    # --------------------------------------

    topic = random.choice(
        state_info["topics"]
    )


    # --------------------------------------
    # SELECT HASHTAG
    # --------------------------------------

    hashtag = random.choice(
        state_info["hashtags"]
    )


    # --------------------------------------
    # SELECT EMOJI
    # --------------------------------------

    emoji = random.choice(
        emojis
    )


    # --------------------------------------
    # SELECT PATTERN
    # --------------------------------------

    pattern = random.choice(
        tweet_patterns
    )


    # --------------------------------------
    # GENERATE TWEET
    # --------------------------------------

    tweet = pattern.format(
        leader=leader,
        state=state,
        topic=topic,
        hashtag=hashtag,
        emoji=emoji
    )


    # --------------------------------------
    # WRITE ROW
    # --------------------------------------

    writer.writerow([
        tweet,
        leader,
        party,
        state,
        topic
    ])


# ==========================================
# CLOSE FILE
# ==========================================

csv_file.close()


# ==========================================
# DONE
# ==========================================

print("\nDataset Generated Successfully")
print("File Name: election_tweets.csv")
print("Total Rows:", TOTAL_ROWS)