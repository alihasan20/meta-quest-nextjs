import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-24">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Top Section: Logo, Socials, and Link Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Left Column: Logo & Socials */}
          <div className="lg:col-span-3">
            {/* Meta Logo */}
            <div className="mb-6 flex items-center">
              <img 
                src="https://static.xx.fbcdn.net/rsrc.php/y9/r/tL_v571NdZ0.svg" 
                alt="Meta Logo" 
                className="h-[20px] w-auto" 
              />
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              
              {/* Facebook */}
              <Link href="#" className="group">
                <div 
                  className="w-5 h-5 bg-[#65676B] group-hover:bg-[#0866FF] transition-colors duration-300"
                  style={{
                    WebkitMaskImage: `url('https://scontent.fdel1-8.fna.fbcdn.net/v/t39.2365-6/425860105_925920989121941_6933048753023841367_n.svg?_nc_cat=1&ccb=1-7&_nc_sid=aa6a2f&_nc_ohc=ERRY5PFe0a0Q7kNvwExbEDL&_nc_oc=AdoXQ4CZYJXdd5uinqo6Vt6_e4HmU5pSPZ4qr_3IAR7WZrEmiYy9qTB8Gs8K7uwwI9g&_nc_zt=14&_nc_ht=scontent.fdel1-8.fna&_nc_gid=jr3Owd0RdhzCO59rGoYKpQ&_nc_ss=7b289&oh=00_Af803FlXQ8mkK6yNA6AUkQiB7URL1Sc6Mz_JLI0zZ45L8g&oe=6A2C95E2')`,
                    WebkitMaskSize: 'contain',
                    WebkitMaskPosition: 'center',
                    WebkitMaskRepeat: 'no-repeat',
                    maskImage: `url('https://scontent.fdel1-8.fna.fbcdn.net/v/t39.2365-6/425860105_925920989121941_6933048753023841367_n.svg?_nc_cat=1&ccb=1-7&_nc_sid=aa6a2f&_nc_ohc=ERRY5PFe0a0Q7kNvwExbEDL&_nc_oc=AdoXQ4CZYJXdd5uinqo6Vt6_e4HmU5pSPZ4qr_3IAR7WZrEmiYy9qTB8Gs8K7uwwI9g&_nc_zt=14&_nc_ht=scontent.fdel1-8.fna&_nc_gid=jr3Owd0RdhzCO59rGoYKpQ&_nc_ss=7b289&oh=00_Af803FlXQ8mkK6yNA6AUkQiB7URL1Sc6Mz_JLI0zZ45L8g&oe=6A2C95E2')`,
                    maskSize: 'contain',
                    maskPosition: 'center',
                    maskRepeat: 'no-repeat',
                  }}
                />
              </Link>
              
              {/* Threads */}
              <Link href="#" className="group">
                <div 
                  className="w-5 h-5 bg-[#65676B] group-hover:bg-black transition-colors duration-300"
                  style={{
                    WebkitMaskImage: `url('https://scontent.fdel1-8.fna.fbcdn.net/v/t39.2365-6/708050048_1337770025113126_3396427311017170232_n.svg?_nc_cat=1&ccb=1-7&_nc_sid=aa6a2f&_nc_ohc=uPaTC54NcbEQ7kNvwGMsLGZ&_nc_oc=Adq3PbF07anFsgmjQ6R_7K1OYzjQCkcmS6_lt6lVtRKpo5DpRj9CDLMlhINV5JRyDmk&_nc_zt=14&_nc_ht=scontent.fdel1-8.fna&_nc_gid=jr3Owd0RdhzCO59rGoYKpQ&_nc_ss=7b289&oh=00_Af912rwlY47bVU7GyW0FD79X0DfFIHT3q2T6C1kA7CrrbA&oe=6A2C7F23')`,
                    WebkitMaskSize: 'contain',
                    WebkitMaskPosition: 'center',
                    WebkitMaskRepeat: 'no-repeat',
                    maskImage: `url('https://scontent.fdel1-8.fna.fbcdn.net/v/t39.2365-6/708050048_1337770025113126_3396427311017170232_n.svg?_nc_cat=1&ccb=1-7&_nc_sid=aa6a2f&_nc_ohc=uPaTC54NcbEQ7kNvwGMsLGZ&_nc_oc=Adq3PbF07anFsgmjQ6R_7K1OYzjQCkcmS6_lt6lVtRKpo5DpRj9CDLMlhINV5JRyDmk&_nc_zt=14&_nc_ht=scontent.fdel1-8.fna&_nc_gid=jr3Owd0RdhzCO59rGoYKpQ&_nc_ss=7b289&oh=00_Af912rwlY47bVU7GyW0FD79X0DfFIHT3q2T6C1kA7CrrbA&oe=6A2C7F23')`,
                    maskSize: 'contain',
                    maskPosition: 'center',
                    maskRepeat: 'no-repeat',
                  }}
                />
              </Link>
              
              {/* Instagram */}
              <Link href="#" className="group">
                <div 
                  className="w-5 h-5 bg-[#65676B] group-hover:bg-[#E1306C] transition-colors duration-300"
                  style={{
                    WebkitMaskImage: `url('https://scontent.fdel1-8.fna.fbcdn.net/v/t39.2365-6/425804778_757649995874129_6917476492193301523_n.svg?_nc_cat=1&ccb=1-7&_nc_sid=aa6a2f&_nc_ohc=R3N-FsNhE9AQ7kNvwFkX5Ci&_nc_oc=AdrcLqk9FeNtzj2S42AYoSBNEWc6qSkF36xy9B7CtBe-pybdYE7hrBm_4G58RATkwd4&_nc_zt=14&_nc_ht=scontent.fdel1-8.fna&_nc_gid=jr3Owd0RdhzCO59rGoYKpQ&_nc_ss=7b289&oh=00_Af8dVT_TbfU8iOXsBIG7xBdE4ksOTFqStjchjgXjLuekOw&oe=6A2C7FF8')`,
                    WebkitMaskSize: 'contain',
                    WebkitMaskPosition: 'center',
                    WebkitMaskRepeat: 'no-repeat',
                    maskImage: `url('https://scontent.fdel1-8.fna.fbcdn.net/v/t39.2365-6/425804778_757649995874129_6917476492193301523_n.svg?_nc_cat=1&ccb=1-7&_nc_sid=aa6a2f&_nc_ohc=R3N-FsNhE9AQ7kNvwFkX5Ci&_nc_oc=AdrcLqk9FeNtzj2S42AYoSBNEWc6qSkF36xy9B7CtBe-pybdYE7hrBm_4G58RATkwd4&_nc_zt=14&_nc_ht=scontent.fdel1-8.fna&_nc_gid=jr3Owd0RdhzCO59rGoYKpQ&_nc_ss=7b289&oh=00_Af8dVT_TbfU8iOXsBIG7xBdE4ksOTFqStjchjgXjLuekOw&oe=6A2C7FF8')`,
                    maskSize: 'contain',
                    maskPosition: 'center',
                    maskRepeat: 'no-repeat',
                  }}
                />
              </Link>
              
              {/* X / Twitter */}
              <Link href="#" className="group">
                <div 
                  className="w-4 h-4 bg-[#65676B] group-hover:bg-black transition-colors duration-300"
                  style={{
                    WebkitMaskImage: `url('https://scontent.fdel1-8.fna.fbcdn.net/v/t39.2365-6/426747931_385023204117867_5811151062540225287_n.svg?_nc_cat=1&ccb=1-7&_nc_sid=aa6a2f&_nc_ohc=Tu65NENmzyEQ7kNvwEM0z-r&_nc_oc=AdqVna0M6ufqZn8-WCr3T9xlDvhXnqH9un-Fvp0-DILUie2LPzlWvT8iAVTtE64oJAM&_nc_zt=14&_nc_ht=scontent.fdel1-8.fna&_nc_gid=jr3Owd0RdhzCO59rGoYKpQ&_nc_ss=7b289&oh=00_Af8AfVVV6zx9P7U-1ZdN8gosjEB82VJrQ-LG9QOWZ43AMw&oe=6A2C9E6A')`,
                    WebkitMaskSize: 'contain',
                    WebkitMaskPosition: 'center',
                    WebkitMaskRepeat: 'no-repeat',
                    maskImage: `url('https://scontent.fdel1-8.fna.fbcdn.net/v/t39.2365-6/426747931_385023204117867_5811151062540225287_n.svg?_nc_cat=1&ccb=1-7&_nc_sid=aa6a2f&_nc_ohc=Tu65NENmzyEQ7kNvwEM0z-r&_nc_oc=AdqVna0M6ufqZn8-WCr3T9xlDvhXnqH9un-Fvp0-DILUie2LPzlWvT8iAVTtE64oJAM&_nc_zt=14&_nc_ht=scontent.fdel1-8.fna&_nc_gid=jr3Owd0RdhzCO59rGoYKpQ&_nc_ss=7b289&oh=00_Af8AfVVV6zx9P7U-1ZdN8gosjEB82VJrQ-LG9QOWZ43AMw&oe=6A2C9E6A')`,
                    maskSize: 'contain',
                    maskPosition: 'center',
                    maskRepeat: 'no-repeat',
                  }}
                />
              </Link>
              
              {/* YouTube */}
              <Link href="#" className="group">
                <div 
                  className="w-5 h-5 bg-[#65676B] group-hover:bg-[#FF0000] transition-colors duration-300"
                  style={{
                    WebkitMaskImage: `url('https://scontent.fdel1-8.fna.fbcdn.net/v/t39.2365-6/425519002_724756916408357_7491658959807896355_n.svg?_nc_cat=1&ccb=1-7&_nc_sid=aa6a2f&_nc_ohc=twuQPZ5SzHYQ7kNvwE-E3AK&_nc_oc=AdpkozGXrUq1DMwpkQk95lK7bZJRznlt7Kf_j__aDzxTCn7bqUwaVmFGR_7jU9qPX4M&_nc_zt=14&_nc_ht=scontent.fdel1-8.fna&_nc_gid=jr3Owd0RdhzCO59rGoYKpQ&_nc_ss=7b289&oh=00_Af-upQCY8fHe395t6g9NXrYBe5FySbGcRQrIEXrOirmGjg&oe=6A2C991F')`,
                    WebkitMaskSize: 'contain',
                    WebkitMaskPosition: 'center',
                    WebkitMaskRepeat: 'no-repeat',
                    maskImage: `url('https://scontent.fdel1-8.fna.fbcdn.net/v/t39.2365-6/425519002_724756916408357_7491658959807896355_n.svg?_nc_cat=1&ccb=1-7&_nc_sid=aa6a2f&_nc_ohc=twuQPZ5SzHYQ7kNvwE-E3AK&_nc_oc=AdpkozGXrUq1DMwpkQk95lK7bZJRznlt7Kf_j__aDzxTCn7bqUwaVmFGR_7jU9qPX4M&_nc_zt=14&_nc_ht=scontent.fdel1-8.fna&_nc_gid=jr3Owd0RdhzCO59rGoYKpQ&_nc_ss=7b289&oh=00_Af-upQCY8fHe395t6g9NXrYBe5FySbGcRQrIEXrOirmGjg&oe=6A2C991F')`,
                    maskSize: 'contain',
                    maskPosition: 'center',
                    maskRepeat: 'no-repeat',
                  }}
                />
              </Link>
              
            </div>
          </div>

          {/* Right Column: Links Grid */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-8">
            
            {/* Link Column 1 */}
            <div>
              <h4 className="text-[13px] font-bold text-[#1C1E21] mb-2">Meta Store</h4>
              <ul className="space-y-1.5 mb-8">
                {['Ray-Ban Meta glasses', 'Oakley Meta glasses', 'Meta Ray-Ban Display', 'Compare glasses', 'Meta Quest', 'Meta Quest accessories', 'Apps and games', 'More from Ray-Ban', 'Blog'].map((link) => (
                  <li key={link}><Link href="#" className="text-[13px] text-[#65676B] hover:underline hover:text-[#1C1E21] transition-colors">{link}</Link></li>
                ))}
              </ul>
              
              <h4 className="text-[13px] font-bold text-[#1C1E21] mb-2">Store support and legal</h4>
              <ul className="space-y-1.5">
                {['Meta Help Centre', 'Order status', 'Returns', 'Find a product demo', 'Find a shop', 'Legal', 'Terms of sale', 'Meta Quest safety centre'].map((link) => (
                  <li key={link}><Link href="#" className="text-[13px] text-[#65676B] hover:underline hover:text-[#1C1E21] transition-colors">{link}</Link></li>
                ))}
              </ul>
            </div>

            {/* Link Column 2 */}
            <div>
              <h4 className="text-[13px] font-bold text-[#1C1E21] mb-2">Community</h4>
              <ul className="space-y-1.5 mb-8">
                {['Creators', 'Developers', 'Businesses', 'Non-profits', 'Download SDKs', 'Made for Meta partner programme', 'VR for Good'].map((link) => (
                  <li key={link}><Link href="#" className="text-[13px] text-[#65676B] hover:underline hover:text-[#1C1E21] transition-colors">{link}</Link></li>
                ))}
              </ul>

              <h4 className="text-[13px] font-bold text-[#1C1E21] mb-2">Our actions</h4>
              <ul className="space-y-1.5">
                {['Data and privacy', 'Responsible business practices', 'Accessibility', 'Elections'].map((link) => (
                  <li key={link}><Link href="#" className="text-[13px] text-[#65676B] hover:underline hover:text-[#1C1E21] transition-colors">{link}</Link></li>
                ))}
              </ul>
            </div>

            {/* Link Column 3 */}
            <div>
              <h4 className="text-[13px] font-bold text-[#1C1E21] mb-2">About us</h4>
              <ul className="space-y-1.5 mb-8">
                {['About Meta', 'Company info', 'Careers', 'Media gallery', 'Brand resources', 'For investors', 'Newsroom'].map((link) => (
                  <li key={link}><Link href="#" className="text-[13px] text-[#65676B] hover:underline hover:text-[#1C1E21] transition-colors">{link}</Link></li>
                ))}
              </ul>

              <h4 className="text-[13px] font-bold text-[#1C1E21] mb-2">Site terms and policies</h4>
              <ul className="space-y-1.5 mb-8">
                {['Community Standards', 'Privacy Policy', 'Terms', 'Cookie policy'].map((link) => (
                  <li key={link}><Link href="#" className="text-[13px] text-[#65676B] hover:underline hover:text-[#1C1E21] transition-colors">{link}</Link></li>
                ))}
              </ul>

              <h4 className="text-[13px] font-bold text-[#1C1E21] mb-2">App support</h4>
              <ul className="space-y-1.5">
                {['Facebook Help Centre', 'Messenger Help Centre', 'Instagram Help Centre', 'WhatsApp Help Centre', 'Workplace Help Centre', 'Meta Verified', 'Meta account (single login)'].map((link) => (
                  <li key={link}><Link href="#" className="text-[13px] text-[#65676B] hover:underline hover:text-[#1C1E21] transition-colors">{link}</Link></li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Section: Region and Legal Text aligned perfectly to the upper grid */}
        <div className="mt-12 pt-8 border-t border-gray-200 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Region Selector directly under the Logo Column */}
          <div className="lg:col-span-3">
            <Link href="#" className="text-[13px] font-medium text-[#1C1E21] hover:underline underline-offset-2">
              India (English)
            </Link>
          </div>
          
          {/* Compliance and Copyright Text directly under the Links Column */}
          <div className="lg:col-span-9 text-[11px] text-[#65676B] leading-[1.6] space-y-4 pr-12">
            <p>
              ‡No Cost EMI is a promotional offer made available by Savex Technologies Private Limited ("Savex"), the independent authorized reseller and seller of record for products listed on this site for purchase in India, through its payment partners and participating banks. Meta Platforms Technologies Ireland Limited ("Meta") does not offer, arrange, or facilitate financing and is not involved in any credit decision, loan approval, pricing, servicing, or collections activity related to EMI or any other financing product. All financing terms, eligibility, and approval are determined solely by your card-issuing bank, subject to your bank's terms and conditions.
            </p>
            <p>
              EMI information displayed on this site is provided on an informational basis only, as shared with Meta by Savex, and is presented on a best-effort, "as is" basis. Meta makes no representation or warranty regarding the accuracy, availability, or applicability of any EMI offer to any particular consumer or transaction. Offer availability, eligible products, participating banks, tenures, and terms may change at any time without notice. Your card issuer may charge a processing fee and applicable taxes (including 18% GST on the interest component) even under a No Cost EMI offer.
            </p>
            <p>
              For complete EMI terms, eligibility requirements, and participating bank information, please contact Savex or refer to your card issuer's terms and conditions at checkout.
            </p>
            
            <p>AUTHORIZED RESELLER</p>
            
            <div>
              <p>Products in India are sold and delivered by:</p>
              <Link href="#" className="text-[#0064E0] hover:underline block my-0.5">Savex Technologies Private Limited</Link>
              <p>12th floor, 124-B, Maker Chambers III, Nariman Point, Mumbai - 400021, Maharashtra</p>
            </div>

            <p>META QUEST</p>
            <p>Parents: Important guidance and safety warnings for children's use <Link href="#" className="text-[#0064E0] hover:underline">here</Link>.</p>
            
            <p>AI GLASSES</p>
            <p>Certain Meta AI features only in selected countries and languages. Please check local availability. Software updates required for optimum performance.</p>
            
            <p className="pt-2">©2026 Meta.</p>
          </div>
          
        </div>

      </div>
    </footer>
  );
}