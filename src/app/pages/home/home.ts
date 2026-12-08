import { afterNextRender, Component, DestroyRef, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio.service';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { SectionNav } from '../../layout/section-nav/section-nav';
import { SiteFooter } from '../../layout/site-footer/site-footer';
import { SiteNav } from '../../layout/site-nav/site-nav';
import { About } from '../../sections/about/about';
import { Achievements } from '../../sections/achievements/achievements';
import { Blog } from '../../sections/blog/blog';
import { Contact } from '../../sections/contact/contact';
import { Education } from '../../sections/education/education';
import { Experience } from '../../sections/experience/experience';
import { Hero } from '../../sections/hero/hero';
import { Projects } from '../../sections/projects/projects';
import { Services } from '../../sections/services/services';
import { Skills } from '../../sections/skills/skills';
import { Testimonials } from '../../sections/testimonials/testimonials';
import { WhyHire } from '../../sections/why-hire/why-hire';
import { CvDialog } from '../../shared/cv-dialog/cv-dialog';

@Component({
  selector: 'app-home',
  imports: [
    SiteNav,
    SectionNav,
    SiteFooter,
    Hero,
    Experience,
    Achievements,
    Projects,
    Skills,
    About,
    Education,
    Testimonials,
    WhyHire,
    Services,
    Blog,
    Contact,
    CvDialog,
  ],
  templateUrl: './home.html',
})
export class Home {
  constructor() {
    const scrollSpy = inject(ScrollSpyService);
    const portfolio = inject(PortfolioService);

    afterNextRender(() => scrollSpy.init(portfolio.sectionIds));
    inject(DestroyRef).onDestroy(() => scrollSpy.destroy());
  }
}
