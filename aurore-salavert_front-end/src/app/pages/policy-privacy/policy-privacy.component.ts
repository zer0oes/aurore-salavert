import { HttpClient } from '@angular/common/http';
import { Component, OnInit, Renderer2 } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { environment } from '@src/environment';
import { LocaleService } from '@app/services/locale.service';
import { updatePageSeo } from '@app/services/page-seo';

@Component({
  selector: 'app-policy-privacy',
  templateUrl: './policy-privacy.component.html',
  styleUrls: ['./policy-privacy.component.scss']
})
export class PolicyPrivacyComponent implements OnInit {
  public url = environment.url;
  policyData: any;
  groupedContent: any[] = [];
  introBlocks: any[] = [];
  sections: any[] = [];

  constructor(
    private renderer: Renderer2,
    private metaService: Meta,
    private titleService: Title,
    private route: ActivatedRoute,
    private localeService: LocaleService
  ) { }

  ngOnInit(): void {
    const header = document.querySelector('header');
    if (header) {
      this.renderer.addClass(header, 'header-alt');
    }

    this.route.data.subscribe((data) => {
      this.policyData = data['policyData'].data;
      this.updateTitleWithPolicyData();
      this.groupContentByHeading();
    });
  }

  updateTitleWithPolicyData(): void {
    if (this.policyData && this.policyData.title) {
      const locale = this.localeService.getLocale();
      const policyTitle = this.policyData.title || (locale === 'fr' ? 'Politique de confidentialité' : 'Privacy Policy');
      const description = locale === 'fr'
        ? 'Découvrez comment le site d’Aurore Salavert collecte, utilise et protège vos données personnelles.'
        : 'Learn how Aurore Salavert’s website collects, uses and protects your personal data.';
      updatePageSeo(this.titleService, this.metaService, policyTitle + ' | Aurore Salavert', description, '/privacy-policy', locale);
    }
  }

  groupContentByHeading(): void {
    let currentGroup: any[] = [];

    (this.policyData.text || []).map(withTextMarks).forEach((section: any) => {
      if (section.type === 'heading' && section.level === 2) {
        if (currentGroup.length) {
          this.groupedContent.push(currentGroup);
        }
        currentGroup = [section];
      } else {
        currentGroup.push(section);
      }
    });

    if (currentGroup.length) {
      this.groupedContent.push(currentGroup);
    }

    const hasIntro = this.groupedContent[0]?.[0]?.type !== 'heading';
    this.introBlocks = hasIntro ? this.groupedContent[0] : [];
    this.sections = hasIntro ? this.groupedContent.slice(1) : this.groupedContent;
  }
}

const TEXT_MARKS = ['bold', 'italic', 'underline', 'strikethrough', 'code'];

// Lists the formatting of each text node once, so the template can nest one element per mark.
function withTextMarks(node: any): any {
  if (node.type === 'text') {
    return { ...node, marks: TEXT_MARKS.filter((mark) => node[mark]) };
  }
  return node.children ? { ...node, children: node.children.map(withTextMarks) } : node;
}
