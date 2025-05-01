import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const CounsellorCards = () => {
  const [counsellors, setCounsellors] = useState([]);
  const [selectedCounsellor, setSelectedCounsellor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      setCounsellors([
        {
          "counsellorId":"1",
          "name": "Pallavi Bhaskar",
          "qualifications": [
            "MA Psychology",
            "QPR Certified Crisis Counsellor",
            "Certified Level 1 NLP Life Coach",
            "International Certified Career Coach - Level 1"
          ],
          "experience": "7+ years",
          "shortBio": "Pallavi is a Counselling Psychologist with a Master's in Clinical Psychology and certifications in Neuro-Linguistic Programming (NLP) and Cognitive Behavioural Therapy (CBT). With over 400 hours of counseling experience, she assists individuals with stress, anxiety, trauma, depression, relationship issues, and more.",
          "longBio": "Pallavi is a dedicated Counselling Psychologist with a Master's degree in Clinical Psychology and over 400 hours of hands-on counseling experience. She is a Certified Practitioner in Neuro-Linguistic Programming (NLP) and a Level 1 NLP Life Coach, with additional Cognitive Behavioural Therapy (CBT) certification. Pallavi specializes in helping individuals navigate diverse concerns such as stress, anxiety, trauma, depression, relationship issues, break-ups, grief, workplace stress, anger management, emotional regulation, self-esteem, and decision-making. She also has experience supporting neurodiverse children in overcoming daily challenges at school and home. With a background in management and over seven years of experience working with startups and multinational organizations, Pallavi brings a unique blend of psychological expertise and practical business insight to her practice. Her holistic and empathetic approach empowers clients to achieve mental well-being and personal growth.",
          "concernsAddressed": [
            "Anxiety",
            "Depression",
            "Relationship Concerns",
            "Family Related Concerns",
            "Low Self-Esteem and Confidence",
            "Stress Management",
            "Coping Skills",
            "Behavior Modification"
          ],
          "languages": ["English", "Kannada"],
          "hobbies": "During her free time, Pallavi enjoys taking long walks, listening to music, and spending time with her family, close friends, and pet dog.",
          "linkedin": "Pallavi's Linkedin",
          "image": "/assests/Pallavi_Bhaskar.png"
        },
        {
          "counsellorId":"2",
          "name": "Divya Dogra",
          "qualifications": [
            "MA Psychology",
            "BSc Nursing"
          ],
          "experience": "3+ years",
          "shortBio": "Divya Dogra is a highly skilled professional with a Master's in Psychology and a Bachelor's in Nursing. She combines psychological insights with practical medical knowledge, offering a unique perspective to her work. Divya specializes in child and adolescent psychology, particularly ADHD and Autism, as well as marital and adult counseling.",
          "longBio": "Divya Dogra is a dedicated Psychologist and Nursing Professional with a Master of Arts in Psychology and a Bachelor of Science in Nursing. Her unique blend of psychological expertise and practical medical knowledge enables her to provide comprehensive mental health care. During her academic journey, Divya completed two significant internships at Neuro-Psychological Centers. Her first internship, spanning one month, focused on child and adolescent psychology, particularly ADHD and Autism. Her passion for mental health in young individuals was evident as she immersed herself in these conditions. Her second internship, lasting four months, delved deeper into marital and adult counseling, where she managed cases involving anxiety, stress, and depression with empathy and expertise. At the Bengaluru Neuro Center, Divya demonstrated her proficiency in conducting assessments using the Nimhans Neuro-Psychological Battery, showcasing her ability to evaluate cognitive functions and psychological well-being accurately. Divya's dedication to holistic healing and her deep understanding of psychological and medical aspects make her a valuable asset in mental health care. She continues to make meaningful contributions to the well-being of individuals and communities.",
          "concernsAddressed": [
            "ADHD and Autism in Children and Adolescents",
            "Anxiety",
            "Stress",
            "Depression",
            "Marital Counseling",
            "Adult Counseling",
            "Eating Disorders",
            "Self Esteem",
            "Anger",
            "School Bullying"
          ],
          "languages": ["English", "Hindi", "Kangri"],
          "hobbies": "In her free time, Divya enjoys reading, practicing yoga, and spending time with her family and friends.",
          "linkedin": "Divya Dogra's Linkedin",
          "image": "/assests/Divya_Dogra.png"
        },
        {
          "counsellorId":"3",
          "name": "Harshita Lalwani",
          "qualifications": [
            "MSc. Counselling Psychology"
          ],
          "experience": "2+ years",
          "employment": "Employed at Insighte Childcare from June 2023 to present",
          "shortBio": "Harshita Lalwani is a committed and compassionate child therapist with a Master's degree in Counselling Psychology. She specializes in understanding and addressing the unique emotional, social, and cognitive needs of children and adolescents. Harshita is experienced in providing support to young people facing a variety of challenges, including educational counselling, ensuring that academic issues are considered within the broader context of their lives. She is dedicated to empowering young individuals to thrive emotionally, socially, and academically.",
          "longBio": "Harshita Lalwani holds a Master's degree in Counselling Psychology and has been a valuable member of Insighte Childcare since June 2023. With over 2 years of professional experience, Harshita has made significant contributions to the field of mental health. During her Master's program, she worked closely with children on the neurodevelopmental spectrum, providing therapy to children and adolescents. Harshita possesses a thorough understanding of learning disabilities and child development across social, behavioural, and cognitive domains. She employs a variety of counselling strategies and therapeutic interventions to foster healthy growth and empower children to overcome obstacles. Her expertise includes diagnosing mental health issues and providing appropriate therapies and psychoeducation to both children and their stakeholders, such as parents. Harshita's proficiency with various inventory and screening methods ensures reliable assessments and the creation of targeted treatment plans.",
          "concernsAddressed": [
            "Conduct issues",
            "Academic challenges",
            "Social skills",
            "Emotional regulation",
            "Self-esteem and identity issues",
            "Assessing and providing interventions for developmental disorders",
            "Learning Disabilities",
            "Attention Deficit/Hyperactivity Disorder (ADHD)",
            "Autism Spectrum Disorders (ASD)",
            "Behavioral Issues",
            "Trauma and Stress",
            "Academic Motivation",
            "Executive Functioning",
            "Parent and Family Dynamics",
            "Peer Relationships",
            "Transition Planning"
          ],
          "languages": {
            "fluent": ["English", "Hindi"],
            "moderate": ["Kannada"]
          },
          "hobbies": "Harshita has an artistic side and enjoys doodling, painting, and origami. In her free time, she loves reading, exploring different cuisines, and traveling around the world. She also enjoys spending time in nature.",
          "linkedin": "Harshita's Linkedin",
          "image": "/assests/Harshitha_Lalwani.png"
        },
        {
          "counsellorId":"4",
          "name": "Rebecca Michael",
          "qualifications": [
            "Master's in Counseling Psychology",
            "Theory and Practical Training in CBT",
            "Science of Happiness: Positive Psychology"
          ],
          "experience": "4+ years",
          "shortBio": "Rebecca Michael is a dedicated Child Counsellor with a master's degree in Counseling Psychology. She is passionate about fostering the well-being and development of children through a warm and empathetic therapeutic relationship. Specializing in Cognitive Behavioral Therapy (CBT) and Play Therapy, Rebecca helps children overcome challenges by teaching resilience and promoting emotional growth.",
          "longBio": "Rebecca Michael is a skilled Child Counsellor with a master's degree in Counseling Psychology and extensive training in both Cognitive Behavioral Therapy (CBT) and Positive Psychology. With a strong commitment to child development, Rebecca utilizes a nurturing approach to create a secure therapeutic environment. Her expertise includes play therapy, mindfulness techniques, and art therapy, which she incorporates to support children in expressing themselves and managing stress. Rebecca's approach is characterized by blending play therapy with CBT, aiming to reshape negative thought patterns and build effective coping mechanisms. She is dedicated to fostering personal growth and emotional well-being in children, focusing on creating a safe space where they can thrive. Rebecca actively engages with parents and caregivers to ensure a holistic approach to each child's development and challenges. Her commitment to ongoing learning and staying updated with the latest research ensures that she provides the best possible support to her young clients.",
          "concernsAddressed": [
            "Child and Adolescent Anxiety",
            "Emotional Regulation Difficulties",
            "Stress Management",
            "Low Self-Esteem",
            "Behavioral Challenges",
            "Trauma and PTSD",
            "Depression",
            "Phobias and Fears",
            "Social Skills Deficits",
            "Peer Relationship Issues",
            "Family Dynamics",
            "ADHD and Other Developmental Disorders",
            "Coping with Life Transitions",
            "Self-Harming Behaviors",
            "Anger Management"
          ],
          "languages": ["English"],
          "hobbies": "In her free time, Rebecca enjoys engaging in creative arts, exploring nature, and spending quality time with her family and friends.",
          "linkedin": "Rebecca's Linkedin",
          "image": "/assests/Rebecca Michael.png"
        },
        {
          "counsellorId":"5",
          "name": "Kriti Rao",
          "qualifications": [
            "Child Psychologist",
            "Bachelor of Arts - BA",
            "MSc in Psychology",
            "Collaborative and Proactive Solutions",
            "Direct Support Professional",
            "Counseling and Therapy"
          ],
          "experience": "3+ years",
          "shortBio": "Kriti Rao is a creative Child Counselor with an MSc in Psychology, focused on improving children's emotional and psychological well-being through engaging methods. By incorporating activities like singing, dancing, art, and movement into her sessions, Kriti helps children express themselves and thrive in a supportive and dynamic environment.",
          "longBio": "Kriti Rao is an innovative Child Counselor with an MSc in Psychology, dedicated to fostering children's psychological, emotional, and self-compassionate growth through interactive and creative approaches. Moving beyond traditional one-on-one talks and static play, Kriti integrates activities such as singing, dancing, art, and movement into her therapeutic sessions. This varied approach not only makes therapy more engaging but also encourages children to express their individuality and thoughts comfortably. By creating a vibrant and supportive environment, Kriti helps children develop their potential and navigate their emotional landscapes more effectively.",
          "concernsAddressed": [
            "Emotional Expression and Regulation",
            "Self-Compassion and Self-Esteem",
            "Social Skills and Peer Relationships",
            "Behavioral Challenges",
            "Anxiety and Stress Management",
            "Life Skills Development",
            "Coping with Life Transitions",
            "Enhancing Creativity and Self-Expression",
            "Improving Focus and Attention",
            "Promoting Healthy Lifestyle Habits",
            "Building Resilience and Confidence",
            "Addressing Trauma and Emotional Difficulties",
            "Developing Communication Skills"
          ],
          "languages": ["English"],
          "hobbies": "Kriti enjoys incorporating creative activities into her work and spending time exploring new art forms and movement practices.",
          "linkedin": "Kriti Rao LinkedIn Profile",
          "image": "/assests/Kriti_Rao.png"
        },
        {
          "counsellorId":"6",
          "name": "Shefali Singh",
          "qualifications": [
            "Bachelor's in Psychology",
            "MA in clinical psychology from SNDT mumbai"
          ],
          "experience": "2+ years",
          "shortBio": "Shefali is a compassionate therapist dedicated to understanding and addressing emotions from their roots. With a deep passion for the human psyche, Shefali combines her love for reading, suspenseful movies, singing, and badminton with her professional work. Inspired by serene mountain landscapes, she brings genuine empathy and sincerity to her practice, guiding clients towards self-discovery and growth.",
          "longBio": "Shefali is a highly empathetic therapist with a profound commitment to understanding emotions from their core. Her passion for delving into the human psyche is complemented by her personal interests, which include immersing herself in books, enjoying suspenseful movies, and finding joy in singing and playing badminton. The tranquil beauty of mountain landscapes provides Shefali with inspiration and clarity, enriching her therapeutic approach. In her professional practice, Shefali employs a sincere and compassionate approach, recognizing that true healing begins with genuine empathy. She is dedicated to guiding her clients on their journey of self-discovery and personal growth, helping them navigate their emotional challenges with understanding and support. Through her empathetic and insightful approach, Shefali fosters a therapeutic environment that promotes healing and transformation.",
          "concernsAddressed": [
            "Anxiety",
            "Depression",
            "Trauma",
            "Procrastination",
            "Stress Management",
            "Self-Esteem Issues",
            "Relationship Challenges",
            "Grief and Loss",
            "Anger Management",
            "Life Transitions",
            "Work-Life Balance",
            "Addiction and Substance Abuse",
            "Self-Harm",
            "Body Image Issues",
            "Coping with Chronic Illness"
          ],
          "languages": ["Hindi", "English"],
          "hobbies": "Reading books, Singing, Badminton",
          "linkedin": "Shefali's Linkedin",
          "image": "/assests/Shefali_Singh.png"
        },
        {
          "counsellorId":"7",
          "name": "Ume Sabah",
          "qualifications": [
            "Master's in Clinical Psychology"
          ],
          "experience": "3+ years",
          "shortBio": "Ume Sabah is a dedicated Counseling Psychologist with a Master's degree in Clinical Psychology. With over two years of experience, she specializes in helping children and adolescents build self-esteem, manage stress, and develop confidence. Ume's practical and engaging approach, combined with her experience working with neurodivergent children, allows her to support her clients effectively in both school and home environments.",
          "longBio": "Ume Sabah is a committed Counseling Psychologist holding a Master's degree in Clinical Psychology. With over two years of professional experience, Ume has made significant contributions in the field of child and adolescent therapy. She is passionate about addressing issues related to self-esteem, stress management, and confidence building in young clients. Ume adopts a practical yet engaging approach to therapy, ensuring that sessions are both effective and enjoyable. Her experience extends to working with neurodivergent children, where she has provided crucial support in navigating challenges both in educational settings and at home. Ume's methodology integrates a supportive and adaptive framework to foster personal growth and emotional resilience in her clients. Her commitment to understanding and addressing the unique needs of each child, combined with her practical approach, enables her to make a positive impact on her clients' lives. Ume's work is characterized by her ability to create a supportive environment that promotes confidence, emotional well-being, and effective coping strategies.",
          "concernsAddressed": [
            "Low Self-Esteem",
            "Low Confidence",
            "Family Relationships",
            "Coping Skills",
            "Behavior Modification",
            "Stress Management",
            "Emotional Regulation",
            "Social Skills Development",
            "Academic Challenges",
            "Self-Identity Issues"
          ],
          "languages": ["English"],
          "hobbies": "Ume enjoys incorporating a playful and practical approach into her work, reflecting her belief that therapy should be both effective and enjoyable.",
          "linkedin": "Ume Sabah's LinkedIn",
          "image": "/assests/Ume_Sabah.png"
        },
        {
          "counsellorId":"8",
          "name": "Utsa Sarkar",
          "qualifications": [
            "Postgraduate Degree in Clinical Psychology",
            "Ms Clinical Psychology",
            "BSc Psychology",
            "Child mind and brain certification"
          ],
          "experience": "2+ years",
          "shortBio": "Utsa Sarkar is a dynamic Child Psychologist with a Postgraduate Degree in Clinical Psychology, known for her creative and engaging approach to therapy. Specializing in play therapy, art therapy, cognitive-behavioral therapy, and creative psychotherapy, Utsa is dedicated to empowering children and nurturing their emotional well-being. Her vibrant personality and innovative methods make her a trusted ally in helping children explore and express themselves in a supportive environment.",
          "longBio": "Utsa Sarkar is a dedicated and imaginative Child Psychologist with a Postgraduate Degree in Clinical Psychology. Her professional journey is marked by a vibrant and creative approach to therapy, underpinned by her training at Pavlov Mental Hospital and certification from the Eastern Zonal Psychological Association. Utsa specializes in play therapy, art therapy, cognitive-behavioral therapy, and creative psychotherapy, blending these techniques to offer a comprehensive therapeutic experience. Her passion for mental health is evident in her playful, engaging style, which helps children feel safe and supported as they navigate their emotional landscapes. During her internship at Pavlov Mental Hospital, Utsa honed her skills in therapeutic techniques and developed a unique approach that combines imaginative play with structured therapeutic interventions. Her work is characterized by a commitment to fostering resilience and happiness in children, using her expertise to create a nurturing space where young minds can thrive. Utsa's approach is defined by her belief in the power of creativity and empathy to unlock each child's potential. By integrating therapeutic games, artistic expression, and storytelling, she ensures that her sessions are both effective and enjoyable, tailored to meet each child's individual needs.",
          "concernsAddressed": [
            "Emotional Regulation",
            "Self-Esteem Issues",
            "Anxiety and Stress",
            "Social Skills Development",
            "Behavioral Challenges",
            "Coping Skills",
            "Trauma and PTSD",
            "Academic Difficulties",
            "Family Dynamics"
          ],
          "languages": ["English", "Hindi"],
          "hobbies": "Utsa enjoys exploring creative arts, engaging in therapeutic activities, and staying active through outdoor adventures.",
          "linkedin": null,
          "image": "/assests/us.png"
        },
        {
          "counsellorId":"9",
          "name": "Nikita Nath",
          "qualifications": [
            "PhD in Psychology (Ongoing)",
            "M.Sc in Psychology (Clinical Specialization)",
            "Certificate Diploma in Basic Counseling"
          ],
          "experience": "6+ years",
          "shortBio": "Nikita Nath is a Child Psychologist and content writer with extensive experience supporting neurodiverse children, including those with ADHD, ASD, GDD, Down Syndrome, Learning Disabilities, and Cerebral Palsy. Her hands-on experience has deepened her understanding of their unique needs and challenges, driving her commitment to their well-being. With an M.Sc in Psychology (Clinical Specialization) and certification in counseling skills, she integrates Humanistic and Cognitive concepts in therapy to create a safe space for children to express themselves. Nikita strongly believes in the power of adult involvement in a child's life and works toward empowering both children and caregivers for positive change and development.",
          "longBio": "Nikita Nath is a dedicated Child Psychologist with a strong background in clinical psychology, counseling, and behavioral therapy. With a PhD in Psychology (ongoing) and an M.Sc in Psychology with a clinical specialization, she has built a robust foundation in mental health support. Her experience spans working with children diagnosed with ADHD, ASD, GDD, Down Syndrome, Learning Disabilities, and Cerebral Palsy. She has worked as a school support teacher, behavioral therapist, and mentor, helping children overcome daily challenges in home and school environments. Her role as Programs Head for the Counseling Vertical at Insighte has allowed her to establish counseling frameworks, manage client intake, and lead mentoring programs for new professionals. Nikita blends Humanistic and Cognitive approaches in her therapy sessions, fostering empathy and emotional exploration in a nurturing environment. She is also passionate about academic research, having published papers on topics like internet addiction, parenting styles, and behavioral patterns in autistic adults. Beyond her clinical work, she contributes as a senior content writer, creating academic articles, blogs, and resources for mental health awareness. Her holistic approach, combined with her expertise in training and mentorship, makes her an advocate for neurodiverse children and their caregivers, striving to enhance their overall well-being and potential.",
          "concernsAddressed": [
            "Anxiety",
            "Depression",
            "Behavioral Challenges",
            "Neurodiversity Support",
            "Emotional Regulation",
            "Family and Relationship Concerns",
            "Stress and Coping Mechanisms",
            "Self-Esteem and Confidence Building",
            "Workplace Stress"
          ],
          "languages": {
            "fluent": ["English", "Hindi", "Bengali"],
            "basic": ["Kannada", "Nepali", "German"]
          },
          "hobbies": "Nikita enjoys reading, which fuels her continuous professional growth, along with taking long walks and engaging in meaningful conversations with family and friends.",
          "linkedin": "Nikita's Linkedin",
          "image": "/assests/Nikita_Nath.png"
        }
      
      ]);
      setLoading(false);
    }, 500);
  }, []);

  
    // Format languages into a readable string
    const formatLanguages = (languages) => {
      if (Array.isArray(languages)) {
        return languages.join(", ");
      } else if (typeof languages === 'object') {
        const allLanguages = [];
        if (languages.fluent) allLanguages.push(`Fluent: ${languages.fluent.join(", ")}`);
        if (languages.moderate) allLanguages.push(`Moderate: ${languages.moderate.join(", ")}`);
        if (languages.basic) allLanguages.push(`Basic: ${languages.basic.join(", ")}`);
        return allLanguages.join(" | ");
      }
      return "";
    };
  
    // Open modal and set selected counsellor
    const openModal = (counsellor) => {
      setSelectedCounsellor(counsellor);
      document.body.style.overflow = 'hidden';  // Disable background scrolling
    };
  
    // Close modal
    const closeModal = () => {
      setSelectedCounsellor(null);
      document.body.style.overflow = 'auto';  // Restore background scrolling
    };
  
    // Handle click outside modal to close it
    const handleBackdropClick = (e) => {
      if (e.target === e.currentTarget) {
        closeModal();
      }
    };
  
    // Handle booking appointment
    const handleBooking = (counsellor) => {
      navigate("/counsellor-ap-form", { state: { counsellor: counsellor } });
    };
  
    // Render counsellor image or default avatar
    const renderCounsellorImage = (counsellor) => (
      <div className="relative overflow-hidden rounded-lg">
        <img 
          src={counsellor.image || "/api/placeholder/100/100"} 
          alt={counsellor.name}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/api/placeholder/100/100";
          }}
          className="w-24 h-24 object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
    );
  
    // Filter counsellors based on search input
    const filteredCounsellors = counsellors.filter(counsellor => 
      counsellor.name.toLowerCase().includes(filter.toLowerCase()) ||
      counsellor.concernsAddressed.some(concern => 
        concern.toLowerCase().includes(filter.toLowerCase())
      )
    );
  
    return (
      <div className="bg-pink-50 min-h-screen p-10 md:p-6 lg:p-26 pt-16">
        {/* Heading and Search */}
        <div className="max-w-6xl mx-auto mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-purple-800 mb-6 scroll-mt-32" id="counsellors-section">
            Our Counsellors
          </h2>
          
          <div className="relative max-w-md mx-auto mb-8">
            <input
              type="text"
              placeholder="Search by name or specialty..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full px-4 py-2 pl-10 pr-4 border border-purple-200 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <svg 
              className="absolute left-3 top-2.5 h-5 w-5 text-purple-500" 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 20 20" 
              fill="currentColor"
            >
              <path 
                fillRule="evenodd" 
                d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" 
                clipRule="evenodd" 
              />
            </svg>
          </div>
        </div>
  
        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-700"></div>
          </div>
        ) : (
          <>
            {/* No Results */}
            {filteredCounsellors.length === 0 && filter && (
              <div className="text-center py-10">
                <p className="text-gray-600">No counsellors found matching "{filter}"</p>
                <button 
                  onClick={() => setFilter("")}
                  className="mt-2 text-purple-600 hover:text-purple-800"
                >
                  Clear search
                </button>
              </div>
            )}
  
            {/* Cards Container */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCounsellors.map((counsellor, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  <div className="p-5">
                    <div className="flex items-start gap-4 mb-4">
                      {renderCounsellorImage(counsellor)}
                      <div>
                        <h2 className="text-lg font-bold text-purple-800">{counsellor.name}</h2>
                        <p className="text-sm text-gray-600">{counsellor.experience} experience</p>
                        <p className="text-sm text-gray-600 mt-1">
                          {counsellor.qualifications[0]}
                        </p>
                      </div>
                    </div>
  
                    <div className="mb-4">
                      <p className="text-sm text-gray-700 line-clamp-2 mb-3">
                        {counsellor.shortBio.split(' ').slice(0, 20).join(' ')}...
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-2">
                        {counsellor.concernsAddressed.slice(0, 3).map((concern, i) => (
                          <span
                            key={i}
                            className="bg-pink-100 text-xs px-2 py-1 rounded-full text-pink-800"
                          >
                            {concern}
                          </span>
                        ))}
                        {counsellor.concernsAddressed.length > 3 && (
                          <span className="text-xs text-gray-500 flex items-center">
                            +{counsellor.concernsAddressed.length - 3} more
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-700">
                        Speaks: <span className="text-gray-900">{formatLanguages(counsellor.languages)}</span>
                      </p>
                    </div>
  
                    <div className="flex justify-between items-center">
                      <button 
                        onClick={() => openModal(counsellor)}
                        className="text-sm text-purple-600 hover:text-purple-800 font-medium"
                      >
                        View Profile
                      </button>
                      <button 
                        className="px-4 py-2 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition shadow-sm hover:shadow"
                        onClick={() => handleBooking(counsellor)}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
  
        {/* Modal */}
        {selectedCounsellor && (
          <div 
            className="fixed inset-0 top-20 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/30 transition-opacity"
            onClick={handleBackdropClick}
          >
            <div 
              className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button 
                className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition z-10"
                onClick={closeModal}
                aria-label="Close modal"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="text-gray-700"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
  
              {/* Hero section with image */}
              <div className="relative h-40 bg-gradient-to-r from-purple-500 to-pink-500">
                <div className="absolute -bottom-12 left-6 border-4 border-white rounded-lg overflow-hidden shadow-lg">
                  <img 
                    src={selectedCounsellor.image || "/api/placeholder/120/120"} 
                    alt={selectedCounsellor.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/api/placeholder/120/120";
                    }}
                    className="w-28 h-28 object-cover"
                  />
                </div>
              </div>
  
              <div className="px-6 pt-16 pb-6">
                {/* Header */}
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-purple-800">{selectedCounsellor.name}</h2>
                  <p className="text-sm text-gray-600 mt-1">{selectedCounsellor.experience} experience</p>
                  <p className="text-sm font-medium text-purple-600 mt-1">
                    {selectedCounsellor.qualifications[0]}
                    {selectedCounsellor.qualifications.length > 1 && ` +${selectedCounsellor.qualifications.length - 1} more`}
                  </p>
                </div>
  
                {/* Content */}
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-purple-700 text-lg">About</h3>
                    <p className="text-gray-700 mt-2">{selectedCounsellor.longBio}</p>
                  </div>
  
                  <div>
                    <h3 className="font-semibold text-purple-700 text-lg">Qualifications</h3>
                    <ul className="text-gray-700 list-disc pl-5 mt-2 space-y-1">
                      {selectedCounsellor.qualifications.map((qual, i) => (
                        <li key={i}>{qual}</li>
                      ))}
                    </ul>
                  </div>
  
                  <div>
                    <h3 className="font-semibold text-purple-700 text-lg">Areas of Expertise</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedCounsellor.concernsAddressed.map((concern, i) => (
                        <span
                          key={i}
                          className="bg-pink-100 text-sm px-3 py-1 rounded-full text-pink-800"
                        >
                          {concern}
                        </span>
                      ))}
                    </div>
                  </div>
  
                  <div>
                    <h3 className="font-semibold text-purple-700 text-lg">Languages</h3>
                    <p className="text-gray-700 mt-2">{formatLanguages(selectedCounsellor.languages)}</p>
                  </div>
                  
                  {selectedCounsellor.hobbies && (
                    <div>
                      <h3 className="font-semibold text-purple-700 text-lg">Personal Interests</h3>
                      <p className="text-gray-700 mt-2">{selectedCounsellor.hobbies}</p>
                    </div>
                  )}
                </div>
  
                {/* Footer */}
                <div className="mt-8 pt-4 border-t border-gray-200">
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="text-sm text-gray-600">
                      <p>Available for online and in-person sessions</p>
                      <p className="mt-1">Next available slot: <span className="font-medium">Tomorrow</span></p>
                    </div>
                    <button 
                      className="w-full sm:w-auto px-6 py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 transition shadow-md hover:shadow-lg"
                      onClick={() => {
                        handleBooking(selectedCounsellor);
                        closeModal();
                      }}
                    >
                      Book Appointment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };
  
  export default CounsellorCards;