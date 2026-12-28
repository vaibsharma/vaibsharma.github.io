import React from 'react';

import EntryList from '../../Components/EntryList';
import Trace from '../../Components/Trace';
import useTitle from '../../Components/useTitle';
import { career } from '../../Data/career';
import entries from '../../Data/content.json';
import profile from '../../Images/profile.jpeg';

export default function Home() {
    useTitle();
    return (
        <>
            <section className="intro">
                <div>
                    <h1>I build infrastructure, and I'm moving into AI inference.</h1>
                    <p>
                        I'm a software engineer at Uber in Bengaluru. I work on the platform that computes
                        metrics for large-scale experiments, and I've also worked on GenAI products for
                        growth and marketing.
                    </p>
                    <p>
                        At Udaan, I led PerceptPixel, a real-time image transformation platform and CDN
                        running on Kubernetes. At Unacademy, I worked on building the live class platform
                        and its web streaming infrastructure, with WebRTC, WebSockets, and FFmpeg.
                    </p>
                    <p>
                        Now I'm going deeper into model serving: latency, throughput, batching, and GPU
                        utilization.
                    </p>
                </div>
                <img src={profile} alt="Vaibhav Sharma" width="176" height="176" />
            </section>

            <section>
                <h2>Career trace</h2>
                <Trace roles={career} />
            </section>

            <section>
                <h2>Learning and building</h2>
                <EntryList entries={entries.slice(0, 4)} />
            </section>
        </>
    );
}
