// Kunci publishable memang boleh tampil di browser; akses data diatur oleh database.
(() => {
  const URL_RPC = 'https://kionzmyjgcjxbzuxacfp.supabase.co/rest/v1/rpc/spmb_submit_pendaftaran';
  const KEY = 'sb_publishable_PwXclKB1-hZ6i03NEjBRmQ_JhCPSEbt';
  const form = document.getElementById('spmb-form');
  if (!form) return;
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById('spmb-status');
  const upper = value => value.trim().replace(/\s+/g, ' ').toLocaleUpperCase('id-ID');
  const newKey = () => crypto.randomUUID();
  let submissionKey = newKey();

  form.elements.tanggal_lahir.max = new Date().toISOString().slice(0, 10);

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    Object.keys(data).forEach(name => { data[name] = data[name].trim(); });
    ['nama_lengkap', 'nama_ayah', 'nama_ibu'].forEach(name => { data[name] = upper(data[name]); });
    data.tahun_ajaran = '2027/2028';
    data.submission_key = submissionKey;

    button.disabled = true;
    status.textContent = 'Mengirim data…';
    try {
      const response = await fetch(URL_RPC, {
        method: 'POST',
        headers: { apikey: KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_data: data })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.code === 'P0001' ? result.message : '');
      status.textContent = 'Pendaftaran terkirim. Nomor pendaftaran Anda: ' + String(result).toUpperCase() + '. Simpan atau foto nomor ini.';
      form.reset();
      submissionKey = newKey();
    } catch (error) {
      const detail = error instanceof Error && error.name === 'Error' && error.message;
      status.textContent = detail || 'Pendaftaran belum berhasil. Coba lagi atau hubungi sekolah lewat WA 0852 4154 5110.';
    } finally {
      button.disabled = false;
      status.scrollIntoView({ block: 'center' });
    }
  });
})();
