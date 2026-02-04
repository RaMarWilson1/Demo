import React, { useState } from 'react';
import omd from '../assets/OMDSocial Media.png';

export default function Profile() {
    const [likes, setLikes] = useState(0);

    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <img
                src={omd}
                alt="Profile"
                style={{ width: '150px', height: '150px', borderRadius: '50%' }}
            />
            <h2>RaMar Wilson</h2>
            <p>I'm a Computer Science student at Saint Joseph's University graduating May 2026, passionate about building technology that solves real problems and creates lasting impact.

This past summer, I was a Software Engineering Intern at Medidata Solutions in NYC, where I led architecture decisions for a C-suite web application, integrated facial recognition to manage 10,000+ media assets, and built 3 interactive dashboards in ReportPortal that improved QA efficiency by 25%. I also authored internal API documentation that increased developer productivity by 30%.

Outside of my internship, I'm the founder of One More Day (onemoredayapp.com), a COPPA-compliant mental health support platform serving 45+ active users. I designed and deployed the full-stack application using Next.js, PostgreSQL, and Drizzle ORM, implementing secure authentication, age verification, and a comprehensive admin moderation system. With a 50% user retention rate, One More Day demonstrates my ability to build production-ready applications that prioritize user safety and compliance.

I've also:
- Trained an LSTM neural network to generate Bach-style music compositions
- Built a portfolio website achieving a 100 Lighthouse performance score
- Supported 19,000+ students as an IT Support Technician at Saint Joseph's University
- Taught Python, Java, and C++ to 100+ students as a STEM Instructor

Through ColorStack and the HeadStarter Fellowship, I've connected with a community of builders and collaborated on AI-powered projects using OpenAI, Stripe, and Next.js.

I'm currently seeking full-time Software Engineer roles starting May/June 2026. I'm excited to bring my full-stack development skills, entrepreneurial mindset, and passion for impactful technology to a team building products that matter.
</p>
            <button onClick={() => setLikes(likes + 1)} style={{ marginTop: '20px', padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
                {likes} {likes === 1 ? 'Like' : 'Likes'}
            </button>
        </div>
    );
}