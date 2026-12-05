import { CaseDetail, CaseSection, CaseSubsection, Paragraph } from './primitives';
import { ImagePlaceholder } from './image-placeholder';

export function HighFidelitySection() {
  return (
    <CaseSection id="high-fidelity-screens" title="08. Bringing the Experience to Life — High-Fidelity Screens">
      <Paragraph>After exploring the layouts and visual system, I developed the high-fidelity screens in Figma.</Paragraph>
      <Paragraph>
        I grouped the final screens into two experiences: the recruiter dashboard and management journey, followed by the candidate
        interview journey.
      </Paragraph>

      <CaseSubsection title="Recruiter Experience">
        <CaseDetail title="01 — Recruiter Dashboard">
          <Paragraph>The dashboard provides an overview of the recruiter experience and acts as the main starting point.</Paragraph>
          <Paragraph>
            It brings important interview-related information into one place and provides navigation to the main sections of the product.
          </Paragraph>
          <ImagePlaceholder label="Recruiter Dashboard" src="/images/ai-recruiting/high-fidelity/01-recruiter-dashboard.png" />
        </CaseDetail>

        <CaseDetail title="02 — Create Interview">
          <Paragraph>
            This screen allows recruiters to set up an interview by entering the required interview information.
          </Paragraph>
          <Paragraph>The layout focuses on presenting the available fields in a clear and organised structure.</Paragraph>
          <ImagePlaceholder label="Create Interview" src="/images/ai-recruiting/high-fidelity/02-create-interview.png" />
        </CaseDetail>

        <CaseDetail title="03 — All Interviews">
          <Paragraph>The All Interviews screen provides a central place to view interview records.</Paragraph>
          <Paragraph>The structured layout helps recruiters browse and keep track of interview information.</Paragraph>
          <ImagePlaceholder label="All Interviews" src="/images/ai-recruiting/high-fidelity/03-all-interviews.png" />
        </CaseDetail>

        <CaseDetail title="04 — Interview Details & AI Feedback">
          <Paragraph>
            This screen presents the details of an individual interview along with candidate information and AI-generated feedback.
          </Paragraph>
          <Paragraph>It is designed to help recruiters review the interview information from one place.</Paragraph>
          <ImagePlaceholder label="Interview Details & AI Feedback" src="/images/ai-recruiting/high-fidelity/04-interview-details-ai-feedback.png" />
        </CaseDetail>
      </CaseSubsection>

      <CaseSubsection title="Candidate Experience">
        <CaseDetail title="05 — Candidate Interview Instructions">
          <Paragraph>Before starting the interview, candidates are presented with an instructions screen.</Paragraph>
          <Paragraph>
            The purpose is to explain the interview process and help candidates understand what to expect before proceeding.
          </Paragraph>
          <ImagePlaceholder label="Candidate Interview Instructions" src="/images/ai-recruiting/high-fidelity/05-candidate-interview-instructions.png" />
        </CaseDetail>

        <CaseDetail title="06 — Candidate Voice Interview">
          <Paragraph>The voice interview screen focuses on the interaction between the candidate and the AI interviewer.</Paragraph>
          <Paragraph>
            The interface explores different interview states, including when the AI is speaking and when it is listening.
          </Paragraph>
          <Paragraph>
            Visual indicators, microphone controls and the timer help communicate the interview interaction.
          </Paragraph>
          <ImagePlaceholder label="Candidate Voice Interview" src="/images/ai-recruiting/high-fidelity/06-candidate-voice-interview.png" />
        </CaseDetail>

        <CaseDetail title="07 — Interview Completed">
          <Paragraph>
            After the candidate finishes the interview, the completion screen provides a clear confirmation.
          </Paragraph>
          <Paragraph>
            This gives the candidate a simple indication that the interview process has been completed.
          </Paragraph>
          <ImagePlaceholder label="Interview Completed" src="/images/ai-recruiting/high-fidelity/07-interview-completed.png" />
        </CaseDetail>
      </CaseSubsection>
    </CaseSection>
  );
}
