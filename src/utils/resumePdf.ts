import { profileConfig } from '../data/portfolioData';

export function triggerResumeDownload(): void {
  const link = document.createElement('a');
  link.href = profileConfig.resumePath;
  link.download = profileConfig.resumeDownloadName;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
